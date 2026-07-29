import { createReader } from '@/lib/hibyte';
import { ColorFormat, TileForm, validateHeader } from './../utils';

class RAHCSection {
	magic: string;
	sectionSize: number;
	tilesY: number;
	tilesX: number;
	colorFormat: ColorFormat;
	order: TileForm;
	tileDataSize: number;
	data: Buffer;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.sectionSize = reader.uint32();
		validateHeader(this.magic, 'RAHC', this.sectionSize, buffer.length);

		this.tilesY = reader.uint16();
		this.tilesX = reader.uint16();
		const colorFormat = reader.uint32();
		if (!Object.values(ColorFormat).includes(colorFormat as any)) {
			throw new Error(`invalid color depth: ${colorFormat}`);
		} else {
			this.colorFormat = colorFormat as ColorFormat;
		}

		reader.uint16(); // unknown1
		reader.uint16(); // unknown2

		const tiledFlag = reader.uint32();
		const order: TileForm = TileForm.Lineal; // TODO: check to see if lineal is actually what the default should be
		if ((tiledFlag & 0xFF) === 0x0) {
			this.order = TileForm.Horizontal;
		} else {
			this.order = TileForm.Lineal;
		}

		this.tileDataSize = reader.uint32();
		reader.seek(0x04); // unknown3

		this.data = reader.bytes(this.tileDataSize);

		if (this.tilesX !== 0xFFFF) {
			this.tilesX *= 8;
			this.tilesY *= 8;
		}
	}
}

class SOPCSection {
	magic: string;
	sectionSize: number;
	charSize: number;
	charCount: number;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.sectionSize = reader.uint32();
		validateHeader(this.magic, 'SOPC', this.sectionSize, buffer.length);

		reader.seek(0x04); // unknown1
		this.charSize = reader.uint16();
		this.charCount = reader.uint16();
	}
}

export class NCGR {
	magic: string;
	endianness: number;
	fileSize: number;
	headerSize: number;
	sectionCount: number;
	rahc: RAHCSection;
	sopc: Nullable<SOPCSection> = null;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.endianness = reader.uint16();
		reader.seek(0x02); // constant
		this.fileSize = reader.uint32();
		validateHeader(this.magic, 'RGCN', this.fileSize, buffer.length);

		if (this.endianness === 0xFFFE) {
			this.magic = this.magic.split('').reverse().join('');
		}

		this.headerSize = reader.uint16();
		this.sectionCount = reader.uint16();

		let rahcBuffer: Nullable<Buffer> = null;
		let sopcBuffer: Nullable<Buffer> = null;

		for (let i = 0; i < this.sectionCount; i++) {
			const id = reader.string(4, 'ascii');
			const size = reader.uint32();
			reader.seek(-0x08);
			if (id === 'RAHC') {
				if (rahcBuffer !== null) {
					throw new Error(`"${id}" section is already defined`);
				}
				rahcBuffer = reader.bytes(size);
			} else if (id === 'SOPC') {
				if (sopcBuffer !== null) {
					throw new Error(`"${id}" section is already defined`);
				}
				sopcBuffer = reader.bytes(size);
			} else {
				throw new Error(`unknown section: "${id}"`);
			}
		}

		if (rahcBuffer === null) {
			throw new Error('missing section: "RAHC"');
		}
		this.rahc = new RAHCSection(rahcBuffer);

		if (sopcBuffer !== null) {
			this.sopc = new SOPCSection(sopcBuffer);
		}
	}
}