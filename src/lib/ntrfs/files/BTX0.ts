import { createReader, IHiBufferReader } from "@/lib/hibyte";
import { validateHeader } from "../utils";

export interface ITextureInfo {
	name: string;
	parameters: number;
	width2: number;

	// parsed parameters
	repeatX: number;		// 0 = freeze; 1 = repeat
	repeatY: number;		// 0 = freeze; 1 = repeat
	flipX: number;			// 0 = no; 1 = flip each 2nd texture (requires repeat)
	flipY: number;			// 0 = no; 1 = flip each 2nd texture (requires repeat)
	width: number;			// 8 << width
	height: number;			// 8 << height
	format: number;			// Texture format
	color0: number;			// 0 = displayed; 1 = transparent
	coordTransf: number;	// Texture coordination transformation mode
	depth: number;

	data: Buffer;
}

interface IPaletteInfo {
	name: string;
	data: Buffer;
}

const FORMAT_DEPTH: number[] = [0, 8, 2, 4, 8, 2, 8, 16];
const PALETTE_SIZE: number[] = [0x00, 0x40, 0x08, 0x20, 0x200, 0x200, 0x10, 0x00];

// ImageData interface for rendered textures
export interface ImageData {
	width: number;
	height: number;
	data: Uint8ClampedArray; // RGBA data
}

class TEX0Section {
	magic: string;
	sectionSize: number;

	dataSize: number;
	infoOffset: number;
	dataOffset: number;
	compressedDataSize: number;
	compressedInfoOffset: number;
	compressedDataOffset: number;
	compressedInfoDataOffset: number;
	paletteDataSize: number;
	paletteInfoOffset: number;
	paletteDataOffset: number;

	textureInfo: ITextureInfo[] = [];
	paletteInfo: IPaletteInfo[] = [];

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.sectionSize = reader.uint32();
		validateHeader(this.magic, 'TEX0', this.sectionSize, buffer.length);

		reader.seek(0x04); // padding
		this.dataSize = reader.uint16();
		this.infoOffset = reader.uint16();
		reader.seek(0x04); // padding
		this.dataOffset = reader.uint32();
		reader.seek(0x04); // padding
		this.compressedDataSize = reader.uint16() << 3;
		this.compressedInfoOffset = reader.uint16();
		reader.seek(0x04); // padding
		this.compressedDataOffset = reader.uint32();
		this.compressedInfoDataOffset = reader.uint32();
		reader.seek(0x04); // padding
		this.paletteDataSize = reader.uint32() << 3;
		this.paletteInfoOffset = reader.uint32();
		this.paletteDataOffset = reader.uint32();
	}

	populateTextureInfo(reader: IHiBufferReader) {
		const start = reader.getPosition();
		reader.seek(0x01); // dummy
		const objectCount = reader.uint8();
		const blockSize = reader.uint16();

		// unknown block
		reader.seek(0x08 + (objectCount * 0x04));

		// info block
		reader.seek(0x02); // header size
		const dataSize = reader.uint16();

		let compressedStartOffset = 0x00;

		for (let i = 0; i < objectCount; i++) {
			const textureOffset = reader.uint16();
			const parameters = reader.uint16();
			const width2 = reader.uint8();
			const unknown = reader.uint8();
			reader.seek(0x02); // 2 unknown bytes

			const coordTransf = parameters & 14;
			const color0 = (parameters >> 13) & 1;
			const format = (parameters >> 10) & 7;
			let height = 8 << ((parameters >> 7) & 7);
			let width = 8 << ((parameters >> 4) & 7);
			const flipY = (parameters >> 3) & 1;
			const flipX = (parameters >> 2) & 1;
			const repeatY = (parameters >> 1) & 1;
			const repeatX = parameters & 1;

			// Handle special width/height cases
			if (width === 0x00) {
				switch (unknown & 0x3) {
					case 2:
						width = 0x200;
						break;
					default:
						width = 0x100;
						break;
				}
			}
			if (height === 0x00) {
				switch ((unknown >> 4) & 0x3) {
					case 2:
						height = 0x200;
						break;
					default:
						height = 0x100;
						break;
				}
			}

			const depth = FORMAT_DEPTH[format];

			let dataStart: number;
			if (format === 5) {
				dataStart = start + compressedStartOffset + (textureOffset * 8);
				compressedStartOffset += (width * height / 8);
			} else {
				dataStart = start + this.dataOffset + (textureOffset * 8);
			}

			const dataSize = Math.floor(width * height * depth / 8);

			const position = reader.getPosition();
			this.textureInfo.push({
				name: '',
				parameters,
				width2,
				coordTransf,
				color0,
				format,
				height,
				width,
				flipX,
				flipY,
				repeatY,
				repeatX,
				depth,
				data: reader.bytes(dataSize, dataStart),
			});
			reader.setPosition(position);
		}

		// texture names
		for (let i = 0; i < objectCount; i++) {
			this.textureInfo[i].name = reader.string(0x10, 'ascii').replace(/\0/g, '');
		}
	}

	populatePaletteInfo(reader: IHiBufferReader) {
		const start = reader.getPosition();
		reader.seek(0x01); // dummy
		const objectCount = reader.uint8();
		const blockSize = reader.uint16();

		// unknown block
		reader.seek(0x08 + (objectCount * 0x04));

		// info block
		reader.seek(0x02); // header size
		const dataSize = reader.uint16();

		for (let i = 0; i < objectCount; i++) {
			const position = reader.getPosition();
			const offset = reader.uint16() & 0x1FFF;
			// TODO: figure out how long a palette is. 50 is placeholder
			this.paletteInfo.push({
				name: '',
				data: reader.bytes(50, start + this.paletteDataOffset + (offset * 8)),
			});
			reader.setPosition(position);
			reader.seek(0x02); // unused
		}

		for (let i = 0; i < objectCount; i++) {
			this.paletteInfo[i].name = reader.string(0x10, 'ascii').replace(/\0/g, '');
		}
	}
}

export class BTX0 {
	magic: string;
	endianness: number;
	fileSize: number;
	headerSize: number;
	sectionCount: number;
	tex0: TEX0Section;

	constructor(buffer: Buffer) {
		const reader = createReader(buffer, 'LE');
		this.magic = reader.string(4, 'ascii');
		this.endianness = reader.uint16();
		reader.seek(0x02); // constant
		this.fileSize = reader.uint32();
		validateHeader(this.magic, 'BTX0', this.fileSize, buffer.length);
		
		if (this.endianness === 0xFFFE) {
			this.magic = this.magic.split('').reverse().join('');
		}

		this.headerSize = reader.uint16();
		this.sectionCount = reader.uint16();

		const offset = reader.uint32();
		reader.setPosition(offset);

		const id = reader.string(4, 'ascii');
		const size = reader.uint32();

		reader.seek(-0x08);

		this.tex0 = new TEX0Section(reader.bytes(size));
		
		reader.seek(offset + this.tex0.infoOffset);
		this.tex0.populateTextureInfo(reader);

		reader.seek(offset + this.tex0.paletteInfoOffset);
		this.tex0.populatePaletteInfo(reader);
	}

	getTexture(textureIdentifier: number | string, paletteIdentifier?: number | string) {
		let textureIndex: number;
		let paletteIndex: number;
		
		if (typeof textureIdentifier === 'number') {
			textureIndex = textureIdentifier;
			if (textureIndex < 0 || textureIndex >= this.tex0.textureInfo.length) { throw new Error(`invalid texture index: ${textureIdentifier}`); }
		} else {
			textureIndex = this.tex0.textureInfo.findIndex(x => x.name === textureIdentifier);
			if (textureIndex === -1) { throw new Error(`invalid texture name: "${textureIdentifier}"`); }
		}

		if (typeof paletteIdentifier === 'number') {
			paletteIndex = paletteIdentifier;
			if (paletteIndex < 0 || paletteIndex >= this.tex0.paletteInfo.length) { throw new Error(`invalid palette index: ${paletteIdentifier}`); }
		} else if (typeof paletteIdentifier === 'string') {
			paletteIndex = this.tex0.paletteInfo.findIndex(x => x.name === paletteIdentifier);
			if (paletteIndex === -1) { throw new Error(`invalid palette name: "${paletteIdentifier}"`); }
		} else {
			const textureName = this.tex0.textureInfo[textureIndex].name;
			paletteIndex = this.tex0.paletteInfo.findIndex(x => x.name === `${textureName}_pl`);
			if (paletteIndex === -1) {
				paletteIndex = this.tex0.paletteInfo.findIndex(x => x.name === textureName);
			}
			if (paletteIndex === -1) {
				paletteIndex = textureIndex;
				if (paletteIndex < 0 || paletteIndex >= this.tex0.paletteInfo.length) {
					paletteIndex = 0;
					//throw new Error(`failed to automatically determine palette index`);
				}
			}
		}

		const texture = this.tex0.textureInfo[textureIndex];
		const palette = this.tex0.paletteInfo[paletteIndex];
		//const result = Buffer.alloc(texture.width * texture.height * 0x08);
		const result: [r: number, g: number, b: number, a: number][] = [];

		const sizes = [0x00, 0x40, 0x08, 0x20, 0x200, 0x200, 0x10, 0x00];
		const colors = bgr555(palette.data.subarray(0x00, sizes[texture.format]));

		if (texture.format === 5) { throw new Error('compressed'); }

		let data = texture.data;
		if (texture.format === 3) {
			data = bytesToBit4(data);
		} else if (texture.format === 2) {
			data = bit8ToBit2(data);
		}

		console.log(data);

		for (let h = 0; h < texture.height; h++) {
			for (let w = 0; w < texture.width; w++) {
				let color: [r: number, g: number, b: number, a: number] = [0, 0, 0, 255];
				try {
					if (texture.format === 2 || texture.format === 3 || texture.format === 4) {
						// 2-4-8 bits per color
						color = colors[data[w + h * texture.width]];
					} else if (texture.format === 1) {
						// A3I5 8-bit
						const colorIndex = data[w + h * texture.width] & 0x1F;
						let alpha = (data[w + h * texture.width] >> 5);
						alpha = ((alpha * 4) + (alpha / 2)) * 8;
						color = [
							colors[colorIndex][0],
							colors[colorIndex][1],
							colors[colorIndex][2],
							alpha,
						];
					} else if (texture.format === 6) {
						// A5I3 8-bit
						const colorIndex = data[w + h * texture.width] & 0x7;
						let alpha = (data[w + h * texture.width] >> 3);
						alpha *= 8;
						color = [
							colors[colorIndex][0],
							colors[colorIndex][1],
							colors[colorIndex][2],
							alpha,
						];
					} else if (texture.format === 7) {
						// direct texture 16-bit (not tested)
						const byteColor = data.readUInt16LE((w + h * texture.width) * 2);
						color = [
							(byteColor & 0x1F) * 8,
							((byteColor >> 5) & 0x1F) * 8,
							((byteColor >> 10) & 0x1F) * 8,
							(byteColor >> 15) * 255,
						];
					}
				} catch(e) {
					console.error(e);
				}

				result.push(color);
			}
		}

		return {
			width: texture.width,
			height: texture.height,
			data: result,
		};
	}
}

function bgr555(data: Buffer) {
	const colors: [r: number, g: number, b: number, a: number][] = [];
	for (let i = 0; i < data.length; i += 2) {
		const color = data.readUInt16LE(i);
		colors.push([
			(color & 0x1F) * 8,
			((color >> 5) & 0x1F) * 8,
			((color >> 10) & 0x1F) * 8,
			255,
		]);
	}
	return colors;
}

function bit8ToBit2(data: Buffer): Buffer {
	const result: number[] = [];
	for (let i = 0; i < data.length; i++) {
		result.push(data[i] & 0x3);
		result.push((data[i] >> 2) & 0x3);
		result.push((data[i] >> 4) & 0x3);
		result.push((data[i] >> 6) & 0x3);
	}
	return Buffer.from(result);
}

function bytesToBit4(data: Buffer): Buffer {
	const result: number[] = [];
	for (let i = 0; i < data.length; i++) {
		result.push(data[i] & 0xF);
		result.push((data[i] >> 4) & 0xF);
	}
	return Buffer.from(result);
}