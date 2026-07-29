import { createReader } from '@/lib/hibyte';
import { validateHeader } from '../utils';
import { NitroFS, readFAT, readFNT, type IFAT, type IFNT } from './../NitroFS';

export class NARC extends NitroFS {
	magic: string;
	byteOrder: number;
	version: number;
	fileSize: number;
	headerSize: number;
	sectionCount: number;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		
		const magic = reader.string(4, 'ascii');
		const byteOrder = reader.uint16();
		const version = reader.uint16();
		const fileSize = reader.uint32(); // reader.seek(0x04);
		validateHeader(magic, 'NARC', fileSize, buffer.length);

		const headerSize = reader.uint16();
		if (headerSize !== 0x10) {
			throw new Error(`invalid header size: ${headerSize}`);
		}

		let fnt: Nullable<IFNT> = null;
		let fat: Nullable<IFAT> = null;
		let imgStart: Nullable<number> = null;

		const sectionCount = reader.uint16();
		for (let i = 0; i < sectionCount; i++) {
			const id = reader.string(4);
			let size = reader.uint32() - 0x08;

			if (id === 'BTNF') {
				// fnt
				fnt = {
					magic: id,
					start: reader.getPosition() - 0x08,
					length: size + 0x08,
					data: new Map(),
				}
			} else if (id === 'BTAF') {
				// fat
				const fileCount = reader.uint16();
				reader.seek(2); // reserved
				fat = {
					magic: id,
					start: reader.getPosition(),
					length: size - 0x04,
					data: [],
				}
				size -= 0x04;
			} else if (id === 'GMIF') {
				// img
				imgStart = reader.getPosition();
			} else {
				throw new Error(`unknown section: "${id}"`);
			}
			reader.seek(size);
			reader.seek(reader.getPosition() % 4);
		}

		if (fnt === null) { throw new Error('missing section: "BTNF"'); }
		if (fat === null) { throw new Error('missing section: "BTAF"'); }
		if (imgStart === null) { throw new Error('missing section: "GMIF"'); }

		fnt.data = readFNT(reader.bytes(fnt.length, fnt.start));
		fat.data = readFAT(reader.bytes(fat.length, fat.start), fnt.data);

		super(reader, imgStart, fnt, fat);
		this.magic = magic;
		this.byteOrder = byteOrder;
		this.version = version;
		this.fileSize = fileSize;
		this.headerSize = headerSize;
		this.sectionCount = sectionCount;
	}
}