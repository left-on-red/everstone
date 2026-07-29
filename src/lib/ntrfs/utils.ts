import { NCER, NCGR, NCLR } from './files'

export function validateHeader(magicValue: string, expectedValue: string, blockSize: number, bufferSize: number) {
	if (magicValue !== expectedValue) {
		throw new Error(`bad block identifier: "${magicValue}" (expected "${expectedValue}")`);
	}
	if (blockSize !== bufferSize) {
		throw new Error(`bad block size: ${bufferSize} (expected ${blockSize})`);
	}
}

export function bgr555(data: Buffer) {
	const colors: Color[] = [];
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

export const TileForm = {
	Lineal: 0,
	Horizontal: 1,
	Vertical: 2,
} as const;

export const ColorFormat = {
	A3I5: 1,		// 8 bits-> 0-4: index; 5-7: alpha
	colors4: 2,		// 2 bits for 4 colors
	colors16: 3,	// 4 bits for 16 colors
	colors256: 4,	// 8 bits for 256 colors
	texel4x4: 5,	// 32bits, 2bits per Texel (only in textures)
	A5I3: 6,		// 8 bits-> 0-2: index; 3-7: alpha
	direct: 7,		// 16bits, color with BGR555 encoding
	colors2: 8,		// 1 bit for 2 colors
	BGRA32: 9,		// 32 bits -> ABGR
	A4I4: 10,
	ABGR32: 11
} as const;

export type TileForm = Enum<typeof TileForm>;
export type ColorFormat = Enum<typeof ColorFormat>;
export type Color = [r: number, g: number, b: number, a: number];

function byteToBits(byte: number): number[] {
	const bits: number[] = [];
	for (let j = 7; j >= 0; j--) {
		bits.push((byte >> j) & 1);
	}
	return bits;
}

function byteToBit2(byte: number): number[] {
	const bit2 = [0, 0, 0, 0];
	bit2[0] = byte & 0x3;
	bit2[1] = (byte >> 2) & 0x3;
	bit2[2] = (byte >> 4) & 0x3;
	bit2[3] = (byte >> 6) & 0x3;
	return bit2;
}

function byteToBit4(byte: number): number[] {
	const bit4 = [0, 0];
	bit4[0] = byte & 0x0F;
	bit4[1] = (byte & 0xF0) >> 4;
	return bit4;
}

function getColor(data: Buffer, palette: Color[], format: ColorFormat, position: number): [color: Color, position: number] {
	let color: Color = [0, 0, 0, 0];

	if (format === ColorFormat.A3I5) {
		if (data.length <= position) { return [color, position]; }
		const index = data[position] & 0x1F;
		let alpha = data[position] >> 5;
		alpha = ((alpha * 4) + (alpha / 2)) * 8;
		if (palette.length > index) {
			color = [
				palette[index][0],
				palette[index][1],
				palette[index][2],
				alpha,
			];
		}
		position++;
	} else if (format === ColorFormat.A4I4) {
		if (data.length <= position) { return [color, position]; }
		const index = data[position] & 0xF;
		let alpha = (data[position] >> 4);
		alpha *= 16;
		if (palette.length > index) {
			color = [
				palette[index][0],
				palette[index][1],
				palette[index][2],
				alpha,
			];
		}
		position++;
	} else if (format === ColorFormat.A5I3) {
		if (data.length <= position) { return [color, position]; }
		const index = data[position] & 0x7;
		let alpha = data[position] >> 3;
		alpha *= 8;
		if (palette.length > index) {
			color = [
				palette[index][0],
				palette[index][1],
				palette[index][2],
				alpha,
			];
		}
		position++;
	} else if (format === ColorFormat.colors2) {
		if (data.length <= (position / 8)) { return [color, position]; }
		const bit1 = data[position / 8];
		const index = byteToBits(bit1)[position % 8];
		if (palette.length > index) {
			color = [...palette[index]];
		}
		position++;
	} else if (format === ColorFormat.colors4) {
		if (data.length <= (position / 4)) { return [color, position]; }
		const bit2 = data[position / 4];
		const index = byteToBit2(bit2)[position % 4];
		if (palette.length > index) {
			color = [...palette[index]];
		}
		position++;
	} else if (format === ColorFormat.colors16) {
		if (data.length <= (position / 2)) { return [color, position]; }
		const bit4 = data[position / 2];
		const index = byteToBit4(bit4)[position % 2];
		if (palette.length > index) {
			color = [...palette[index]];
		}
		position++;
	} else if (format === ColorFormat.colors256) {
		if (data.length > position && palette.length > data[position]) {
			color = [...palette[data[position]]];
		}
		position++;
	} else if (format === ColorFormat.direct) {
		if (position + 2 >= data.length) { return [color, position]; }
		const byteColor = data.readUint16LE(position);
		color = [
			(byteColor & 0x1F) * 8,
			((byteColor >> 5) & 0x1F) * 8,
			((byteColor >> 10) & 0x1F) * 8,
			(byteColor >> 15) == 1 ? 255 : 0,
		]
		position += 2;
	} else if (format === ColorFormat.BGRA32) {
		if (position + 4 >= data.length) { return [color, position]; }
		color = [
			data[position+0],
			data[position+1],
			data[position+2],
			data[position+3],
		];
		position += 4;
	} else if (format === ColorFormat.ABGR32) {
		if (position + 4 >= data.length) { return [color, position]; }
		color = [
			data[position+1],
			data[position+2],
			data[position+3],
			data[position+0],
		];
		position += 4;
	} else if (format === ColorFormat.texel4x4) {
		throw new Error(`"texel4x4" color format has not been implemented!`);
	} else {
		throw new Error('unknown color format');
	}

	return [color, position];
}

function horizontalToLineal(horizontal: Buffer, width: number, height: number, bpp: number, tileSize: number) {
	const lineal = Buffer.alloc(horizontal.length);
	const tileWidth = tileSize * bpp / 8; // number of bytes per line in the tile
	// pixels per line * bits per pixel / 8 bits per byte
	const tilesX = width / tileSize;
	const tilesY = height / tileSize;

	let pos = 0;
	for (let ht = 0; ht < tilesY; ht++) {
		for (let wt = 0; wt < tilesX; wt++) {
			// Get the tile data
			for (let h = 0; h < tileSize; h++) {
				for (let w = 0; w < tileWidth; w++) {
					if ((w + h * tileWidth * tilesX) + wt * tileWidth + ht * tilesX * tileSize * tileWidth >= lineal.length) { continue; }
					if (pos >= lineal.length) { continue; }
					lineal[pos++] = horizontal[(w + h * tileWidth * tilesX) + wt * tileWidth + ht * tilesX * tileSize * tileWidth];
				}
			}
		}
	}

	return lineal;
}

function linealToHorizontal(lineal: Buffer, width: number, height: number, bpp: number, tileSize: number) {
	const horizontal = Buffer.alloc(lineal.length);
	const tileWidth = tileSize * bpp / 8; // Calculate the number of byte per line in the tile
	// pixels per line * bits per pixel / 8 bits per byte
	const tilesX = width / tileSize;
	const tilesY = height / tileSize;

	let pos = 0;
	for (let ht = 0; ht < tilesY; ht++) {
		for (let wt = 0; wt < tilesX; wt++) {
			// Get the tile data
			for (let h = 0; h < tileSize; h++) {
				for (let w = 0; w < tileWidth; w++) {
					if ((w + h * tileWidth * tilesX) + wt * tileWidth + ht * tilesX * tileSize * tileWidth >= lineal.length) { continue; }
					if (pos >= lineal.length) { continue; }
					horizontal[(w + h * tileWidth * tilesX) + wt * tileWidth + ht * tilesX * tileSize * tileWidth] = lineal[pos++];
				}
			}
		}
	}

	return horizontal;
}

function getSize(fileSize: number, bpp: number): [width: number, height: number] {
	let width: number;
	let height: number;
	const pixelCount = fileSize * 8 / bpp;
	if (Math.pow(Math.floor(Math.sqrt(pixelCount)), 2) == pixelCount) {
		width = height = Math.floor(Math.sqrt(pixelCount));
	} else {
		width = (pixelCount < 0x100 ? pixelCount : 0x0100);
		height = pixelCount / width;
	}

	if (height === 0) {
		height = 1;
	}
	if (width === 0) {
		width = 1;
	}

	return [width, height];
}

function getImageData(tiles: Buffer, tilePalette: Buffer, palette: Color[][], format: ColorFormat, width: number, height: number) {
	const pixels: Color[] = [];
	let position = 0;
	for (let h = 0; h < height; h++) {
		for (let w = 0; w < width; w++) {
			let paletteIndex = 0;
			if (tilePalette.length <= w + h * width) {
				paletteIndex = 0;
			} else {
				paletteIndex = tilePalette[w + h * width];
			}
			if (paletteIndex >= palette.length) {
				paletteIndex = 0;
			}
			const [color, newPosition] = getColor(tiles, palette[paletteIndex], format, position);
			pixels.push(color);
			position = newPosition;
		}
	}
	return pixels;
}

function getImageData2() {

}

// export function renderSprite(ncer: INCER, ncgr: INCGR, nclr: INCLR) {
// 	const format = ncgr.rahc.colorDepth;
// 	const colors = nclr.pltt.palettes;
// 	const form = ncgr.rahc.order;
// 	const tileSize = 8;

// 	let bpp = 8;
// 	if (format === ColorFormat.colors16) {
// 		bpp = 4;
// 	} else if (format === ColorFormat.colors2) {
// 		bpp = 1;
// 	} else if (format === ColorFormat.colors4) {
// 		bpp = 2;
// 	} else if (format === ColorFormat.direct) {
// 		bpp = 16;
// 	} else if (format === ColorFormat.BGRA32 || format === ColorFormat.ABGR32) {
// 		bpp = 32;
// 	}

// 	let tilePalette = Buffer.alloc(ncgr.rahc.data.length * (tileSize / bpp));

// 	let width = ncgr.rahc.tilesX;
// 	let height = ncgr.rahc.tilesY;

// 	if (ncgr.rahc.tilesX === 0xFFFF) {
// 		const size = getSize(ncgr.rahc.tileDataSize, bpp);
// 		[width, height] = size;
// 	}

// 	let tiles: Buffer;
// 	if (form === TileForm.Horizontal) {
// 		if (height < tileSize) { height = tileSize; }
// 		tiles = linealToHorizontal(ncgr.rahc.data, width, height, bpp, tileSize);
// 		tilePalette = linealToHorizontal(tilePalette, width, height, 8, tileSize);
// 	} else {
// 		tiles = ncgr.rahc.data;
// 	}

// 	let position = 0;
// 	for (let h = 0; h < height; h++) {
// 		for (let w = 0; w < width; w++) {
// 			let paletteIndex = 0;
// 			if (tilePalette.length <= w + h * width) {
// 				paletteIndex = 0;
// 			} else {
// 				paletteIndex = tilePalette[w + h * width];
// 			}
// 			if (paletteIndex >= colors.length) {
// 				paletteIndex = 0;
// 			}

// 			const [color, newPosition] = getColor(tiles, colors[paletteIndex], format, position);
// 			position = newPosition;
// 			// setPixel(w, h, color)
// 		}
// 	}

// 	//tilePal = new byte[tiles.Length * (tile_size / bpp)];

// 	//Set_Tiles(ncgr.rahc.data, ncgr.rahc.nTilesX, ncgr.rahc.nTilesY, ncgr.rahc.depth, ncgr.order, true);
// }