import { createReader } from '@/lib/hibyte';
import { NitroFS, readFAT, readFNT, type IFAT, type IFNT } from './NitroFS';

export default class NitroRom extends NitroFS {
	title: string;
	gameCode: string;
	makerCode: string;
	unitCode: number;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');

		const title = reader.string(12, 'ascii');
		const gameCode = reader.string(4, 'ascii');
		const makerCode = reader.string(2, 'ascii');
		const unitCode = reader.uint8();

		reader.setPosition(0x40);
		const fntOffset = reader.uint32();
		const fntLength = reader.uint32();
		const fatOffset = reader.uint32();
		const fatLength = reader.uint32();

		const fnt: IFNT = {
			magic: 'FNT',
			start: fntOffset,
			length: fntLength,
			data: readFNT(reader.bytes(fntLength, fntOffset)),
		}

		const fat: IFAT = {
			magic: 'FAT',
			start: fatOffset,
			length: fatLength,
			data: readFAT(reader.bytes(fatLength, fatOffset), fnt.data),
		}

		super(reader, 0x00, fnt, fat);
		this.title = title;
		this.gameCode = gameCode;
		this.makerCode = makerCode;
		this.unitCode = unitCode;
	}
}