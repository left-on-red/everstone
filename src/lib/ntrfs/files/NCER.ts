import { createReader, type IHiBufferReader } from '@/lib/hibyte';
import { validateHeader } from './../utils';

function oamSize(shape: number, size: number) {
	let result: [width: number, height: number] = [0, 0];
	switch (shape) {
		case 0x00: // square
			switch (size) {
				case 0x00: result = [8, 8]; break;
				case 0x01: result = [16, 16]; break;
				case 0x02: result = [32, 32]; break;
				case 0x03: result = [64, 64]; break;
			}
			break;
		case 0x01: // horizontal
			switch (size) {
				case 0x00: result = [16, 8]; break;
				case 0x01: result = [32, 8]; break;
				case 0x02: result = [32, 16]; break;
				case 0x03: result = [64, 32]; break;
			}
			break;
		case 0x02: // vertical
			switch (size) {
				case 0x00: result = [8, 16]; break;
				case 0x01: result = [8, 32]; break;
				case 0x02: result = [16, 32]; break;
				case 0x03: result = [32, 64]; break;
			}
			break;
	}

	return result;
}

interface IOAM {
	obj0: {
		yOffset: number,
		rs_flag: number;
		objDisable: number;
		doubleSize: number;
		objMode: number;
		mosaic_flag: number;
		depth: number;
		shape: number;
	};
	obj1: {
		xOffset: number;
		unused: number;
		flipX: number;
		flipY: number;
		select_param: number;
		size: number;
	};
	obj2: {
		tileOffset: number;
		priority: number;
		index_palette: number;
	};
	width: number;
	height: number;
	cellIndex: number;
}

function oamInfo(obj: [obj0: number, obj1: number, obj2: number], cellIndex: number): IOAM {
	const rs_flag = (obj[0] >> 8) & 1;
	const obj0 = {
		yOffset: obj[0] & 0xFF,
		rs_flag,
		objDisable: rs_flag === 0 ? (obj[0] >> 9) & 1 : 0x00,
		doubleSize: rs_flag === 0 ? 0x00 : (obj[0] >> 9) & 1,
		objMode: (obj[0] >> 10) & 3,
		mosaic_flag: (obj[0] >> 12) & 1,
		depth: (obj[0] >> 13) & 1,
		shape: (obj[0] >> 14) & 3,
	};

	const xOffset = obj[1] & 0x01FF;
	const obj1 = {
		xOffset: xOffset >= 0x100 ? xOffset - 0x200 : xOffset,
		unused: rs_flag === 0 ? ((obj[1] >> 9) & 7) : 0x00,
		flipX: rs_flag === 0 ? (obj[1] >> 12) & 1 : 0x00,
		flipY: rs_flag === 0 ? (obj[1] >> 13) & 1 : 0x00,
		select_param: rs_flag !== 0 ? (obj[1] >> 9) & 0x1F : 0x00,
		size: (obj[1] >> 14) & 3,
	}

	const obj2 = {
		tileOffset: obj[2] & 0x03FF,
		priority: (obj[2] >> 10) & 3,
		index_palette: ((obj[2] >> 12) & 0xF),
	}
	const size = oamSize(obj0.shape, obj1.size);
	return {
		obj0,
		obj1,
		obj2,
		width: size[0],
		height: size[1],
		cellIndex,
	}
}

interface IBank {
	partitionOffset: number;
	partitionSize: number;
	nCells: number;
	readonlyCellInfo: number;
	cellOffset: number;
	xMax: number;
	yMax: number;
	xMin: number;
	yMin: number;
	oams: IOAM[];
}

class CEBKSection {
	magic: string;
	sectionSize: number;
	nBanks: number;
	tBank: number;
	blockSize: number;
	maxPartitionSize: number = 0;
	bankDataOffset: number;
	partitionDataOffset: number;
	banks: IBank[];
	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.sectionSize = reader.uint32();
		validateHeader(this.magic, 'KBEC', this.sectionSize, buffer.length);

		this.nBanks = reader.uint16();
		this.tBank = reader.uint16();
		this.bankDataOffset = reader.uint32();
		this.blockSize = reader.uint32() & 0xFF;
		this.partitionDataOffset = reader.uint32();
		reader.seek(0x08); // unused

		this.banks = [...Array(this.nBanks).keys()].map(() => ({
			partitionOffset: 0,
			partitionSize: 0,
			nCells: 0,
			readonlyCellInfo: 0,
			cellOffset: 0,
			xMax: 0,
			yMax: 0,
			xMin: 0,
			yMin: 0,
			oams: [],
		}));
	}

	populatePartitionData(reader: IHiBufferReader) {
		this.maxPartitionSize = reader.uint32();
		const firstPartitionDataOffset = reader.uint32();
		reader.seek(firstPartitionDataOffset - 0x08);
		for (let i = 0; i < this.nBanks; i++) {
			this.banks[i].partitionOffset = reader.uint32();
			this.banks[i].partitionSize = reader.uint32();
		}
	}

	populateBankData(reader: IHiBufferReader) {
		for (let i = 0; i < this.nBanks; i++) {
			this.banks[i].nCells = reader.uint16();
			this.banks[i].readonlyCellInfo = reader.uint16();
			this.banks[i].cellOffset = reader.uint32();

			//console.log('cellOffset: ' + this.banks[i].cellOffset.toString(16));

			if (this.tBank === 0x01) {
				this.banks[i].xMax = reader.uint16();
				this.banks[i].yMax = reader.uint16();
				this.banks[i].xMin = reader.uint16();
				this.banks[i].yMin = reader.uint16();
			}

			// TODO: the cellOffset isn't getting read correctly. perhaps bytes are getting misaligned? plz fix...
			console.log('index: ' + i);

			if (this.tBank === 0x00) {
				console.log((this.nBanks - (i + 1)) * 8 + this.banks[i].cellOffset);
				reader.seek((this.nBanks - (i + 1)) * 8 + this.banks[i].cellOffset);
			} else {
				reader.seek((this.nBanks - (i + 1)) * 0x10 + this.banks[i].cellOffset);
			}

			for (let j = 0; j < this.banks[i].nCells; j++) {
				const obj0 = reader.uint16();
				const obj1 = reader.uint16();
				const obj2 = reader.uint16();
				this.banks[i].oams.push(oamInfo([obj0, obj1, obj2], j));
			}

			this.banks[i].oams.sort((c1, c2) => {
				if (c1.obj2.priority < c2.obj2.priority) {
					return 1;
				} else if (c1.obj2.priority > c2.obj2.priority) {
					return -1;
				} else {
					if (c1.cellIndex < c2.cellIndex) {
						return 1;
					} else if (c1.cellIndex > c2.cellIndex) {
						return -1;
					} else {
						return 0;
					}
				}
			});
		}
	}
}

class LABLSection {
	magic: string;
	sectionSize: number;
	offsets: number[] = [];
	names: string[] = [];

	constructor(buffer: Buffer, bankCount: number) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.sectionSize = reader.uint32();
		validateHeader(this.magic, 'LBAL', this.sectionSize, buffer.length);

		for (let i = 0; i < bankCount; i++) {
			const offset = reader.uint32();
			if (offset >= this.sectionSize - 8) {
				reader.seek(-4);
				break;
			}
			this.offsets.push(offset);
		}

		for (let i = 0; i < bankCount; i++) {
			this.names.push('');
			let byte = reader.uint8();
			while (byte !== 0x00) {
				this.names[i] += String.fromCharCode(byte);
				byte = reader.uint8();
			}
		}

		for (let i = 0; i < bankCount; i++) {
			if (this.names.length <= i) {
				this.names.push(i.toString());
			}
		}
	}
}

export class NCER {
	magic: string;
	endianness: number;
	fileSize: number;
	headerSize: number;
	sectionCount: number;
	cebk: CEBKSection;
	labl: LABLSection;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.endianness = reader.uint16();
		reader.seek(0x02); // constant
		this.fileSize = reader.uint32();
		validateHeader(this.magic, 'RECN', this.fileSize, buffer.length);
		
		if (this.endianness === 0xFFFE) {
			this.magic = this.magic.split('').reverse().join('');
		}

		this.headerSize = reader.uint16();
		this.sectionCount = reader.uint16();

		let cebkBuffer: Nullable<Buffer> = null;
		let lablBuffer: Nullable<Buffer> = null;

		for (let i = 0; i < this.sectionCount; i++) {
			const id = reader.string(4, 'ascii');
			//console.log(id);
			const size = reader.uint32();
			reader.seek(-0x08);
			if (id === 'KBEC') {
				if (cebkBuffer !== null) {
					throw new Error(`"${id}" section is already defined`);
				}
				cebkBuffer = reader.bytes(size);
			} else if (id === 'LBAL') {
				if (lablBuffer !== null) {
					throw new Error(`"${id}" section is already defined`);
				}
				lablBuffer = reader.bytes(size);
			} else if (id === 'TXEU') {
				reader.seek(size);
			} else {
				throw new Error(`unknown section: "${id}"`);
			}
		}

		if (cebkBuffer == null) {
			throw new Error('missing section: "CEBK"');
		}
		this.cebk = new CEBKSection(cebkBuffer);
		if (this.cebk.partitionDataOffset !== 0) {
			reader.setPosition(this.headerSize + this.cebk.partitionDataOffset + 0x08);
			this.cebk.populatePartitionData(reader);
		}
		if (this.cebk.bankDataOffset !== 0) {
			reader.setPosition(this.headerSize + this.cebk.bankDataOffset + 0x08);
			this.cebk.populateBankData(reader);
		}

		if (lablBuffer === null) {
			throw new Error('missing section: "LABL"');
		}
		this.labl = new LABLSection(lablBuffer, this.cebk.nBanks);
	}
}