import { createReader, type IHiBufferReader } from '@/lib/hibyte';
import { ColorFormat, bgr555, validateHeader, type Color } from '@/lib/ntrfs/utils';

class PLTTSection {
	magic: string;
	sectionSize: number;
	colorFormat: ColorFormat;
	paletteLength: number;
	colorStart: number;
	colorCount: number;
	palettes: Color[][];
	
	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.sectionSize = reader.uint32();
		validateHeader(this.magic, 'TTLP', this.sectionSize, buffer.length);

		const colorFormat = reader.uint16();
		if (!Object.values(ColorFormat).includes(colorFormat as any)) {
			throw new Error(`invalid color format: ${colorFormat}`);
		} else {
			this.colorFormat = colorFormat as ColorFormat;
		}

		reader.seek(0x02); // unknown1
		reader.seek(0x04); // unknown2

		this.paletteLength = reader.uint32();
		if (this.paletteLength === 0 || this.paletteLength > this.sectionSize) {
			this.paletteLength = this.sectionSize - 0x18;
		}

		this.colorStart = reader.uint32();
		this.colorCount = this.colorFormat === ColorFormat.colors16 ? 0x10 : 0x100;
		if (this.paletteLength / 2 < this.colorCount) {
			this.colorCount = this.paletteLength / 2;
		}

		this.palettes = [...Array(this.paletteLength / (this.colorCount * 2)).keys()].map(() => []);
	}

	populateColorData(reader: IHiBufferReader) {
		//reader.setPosition(headerOffset + colorStart);
		for (let i = 0; i < this.palettes.length; i++) {
			this.palettes[i] = bgr555(reader.bytes(this.colorCount * 2));
		}
	}
}

class PMCPSection {
	magic: string;
	sectionSize: number;
	firstPaletteIndex: number;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.sectionSize = reader.uint32();
		validateHeader(this.magic, 'PMCP', this.sectionSize, buffer.length);

		reader.seek(0x02); // unknown1
		reader.seek(0x02); // unknown2
		reader.seek(0x04); // unknown3
		this.firstPaletteIndex = reader.uint16();
	}
}

export class NCLR {
	magic: string;
	endianness: number;
	fileSize: number;
	headerSize: number;
	sectionCount: number;
	pltt: PLTTSection;
	pmcp: Nullable<PMCPSection>;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.endianness = reader.uint16();
		reader.seek(0x02); // constant
		this.fileSize = reader.uint32();
		validateHeader(this.magic, 'RLCN', this.fileSize, buffer.length);

		if (this.endianness === 0xFFFE) {
			this.magic = this.magic.split('').reverse().join('');
		}

		this.headerSize = reader.uint16();
		this.sectionCount = reader.uint16();

		let plttBuffer: Nullable<Buffer> = null;
		let pmcpBuffer: Nullable<Buffer> = null;

		for (let i = 0; i < this.sectionCount; i++) {
			const id = reader.string(4, 'ascii');
			const size = reader.uint32();
			reader.seek(-0x08);
			if (id === 'TTLP') {
				if (plttBuffer !== null) {
					throw new Error(`"${id}" section is already defined`);
				}
				plttBuffer = reader.bytes(size);
			} else if (id === 'PMCP') {
				if (pmcpBuffer !== null) {
					throw new Error(`"${id}" section is already defined`);
				}
				pmcpBuffer = reader.bytes(size);
			} else {
				throw new Error(`unknown section: "${id}"`);
			}
		}

		if (plttBuffer === null) {
			throw new Error(`missing section: "PLTT"`);
		}
		this.pltt = new PLTTSection(plttBuffer);
		reader.setPosition(this.headerSize + this.pltt.colorStart);
		this.pltt.populateColorData(reader);

		if (pmcpBuffer !== null) {
			this.pmcp = new PMCPSection(pmcpBuffer);
		} else {
			this.pmcp = null;
		}
	}
}