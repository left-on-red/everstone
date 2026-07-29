import { decompress, drawTiledImage, NARC, read16BitColor, RGBA } from '@/lib/ntrfs';
import { createReader } from '@/lib/hibyte';

class PokemonSpriteEntry {
	frontSprite: Buffer;
	frontFemaleSprite: Buffer;
	frontRig: Buffer;
	frontFemaleRig: Buffer;
	frontCells: Buffer;
	frontAnimation: Buffer;
	frontTile: Buffer;

	backSprite: Buffer;
	backFemaleSprite: Buffer;
	backRig: Buffer;
	backFemaleRig: Buffer;
	backCells: Buffer;
	backAnimation: Buffer;
	backTile: Buffer;

	paletteData: Buffer;
	shinyPaletteData: Buffer;

	decompressedFrontSprite: Nullable<Buffer> = null;
	decompressedFrontRig: Nullable<Buffer> = null;
	decompressedFrontFemaleSprite: Nullable<Buffer> = null;
	decompressedFrontFemaleRig: Nullable<Buffer> = null;

	decompressedBackSprite: Nullable<Buffer> = null;
	decompressedBackRig: Nullable<Buffer> = null;
	decompressedBackFemaleSprite: Nullable<Buffer> = null;
	decompressedBackFemaleRig: Nullable<Buffer> = null;

	palette: RGBA[] = [];
	shinyPalette: RGBA[] = [];

	constructor(files: Buffer[]) {
		this.frontSprite = files[0];
		this.frontFemaleSprite = files[1];
		this.frontRig = files[2];
		this.frontFemaleRig = files[3];
		this.frontCells = files[4];
		this.frontAnimation = files[5];
		this.frontTile = files[8];

		this.backSprite = files[9];
		this.backFemaleSprite = files[10];
		this.backRig = files[11]
		this.backFemaleRig = files[12];
		this.backCells = files[13];
		this.backAnimation = files[14];
		this.backTile = files[18];
		this.backFemaleSprite = files[19];

		this.paletteData = files[18];
		this.shinyPaletteData = files[19];

		const paletteReader = createReader(this.paletteData, 'LE');
		const shinyPaletteReader = createReader(this.shinyPaletteData, 'LE');

		paletteReader.setPosition(40);
		shinyPaletteReader.setPosition(40);

		for (let i = 0; i < 16; i++) {
			this.palette.push(read16BitColor(paletteReader.uint16()));
			this.shinyPalette.push(read16BitColor(shinyPaletteReader.uint16()));
			//this.palette.push(read16BitColor(this.paletteData.readUInt16LE(40 + i * 2)));
			//this.shinyPalette.push(read16BitColor(this.shinyPaletteData.readUint16LE(40 + i * 2)));
		}

		this.decompressedFrontSprite = decompress(this.frontSprite);
		this.decompressedFrontFemaleSprite = decompress(this.frontFemaleSprite);
		this.decompressedFrontRig = decompress(this.frontRig);
		this.decompressedFrontFemaleRig = decompress(this.frontFemaleRig);
		this.decompressedBackSprite = decompress(this.backSprite);
		this.decompressedBackFemaleSprite = decompress(this.backFemaleSprite);
		this.decompressedBackRig = decompress(this.backRig);
		this.decompressedBackFemaleRig = decompress(this.backFemaleRig);
	}

	getSprite(shiny: boolean, back: boolean, female: boolean) {
		let sprite: Buffer | null;
		if (back && female) {
			sprite = this.decompressedBackFemaleSprite;
		} else if (back) {
			sprite = this.decompressedBackSprite;
		} else if (female) {
			sprite = this.decompressedFrontFemaleSprite;
		} else {
			sprite = this.decompressedFrontSprite;
		}

		if (sprite === null) {
			throw new Error(`no sprite; TODO`);
		}

		const palette = shiny ? this.shinyPalette : this.palette;

		return drawTiledImage(sprite.subarray(48), palette, 64, 144, 8, 8, 4);
	}

	getRig(shiny: boolean, back: boolean, female: boolean) {
		let sprite: Buffer | null;
		if (back && female) {
			sprite = this.decompressedBackFemaleRig;
		} else if (back) {
			sprite = this.decompressedBackRig;
		} else if (female) {
			sprite = this.decompressedFrontFemaleRig;
		} else {
			sprite = this.decompressedFrontRig;
		}

		if (sprite == null) {
			throw new Error(`no defined rig`);
		}

		const palette = shiny ? this.shinyPalette : this.palette;

		const image = Buffer.alloc(256 * 128 * 4);

		// for (let y = 0; y < 256; y++) {
		// 	for (let x = 0; x < 128; x++) {
		// 		let c = sprite[y * 256 + x + x % 2 + 48];
		// 		c = x % 2 === 0 ? c & 0b1111 : (c & 0b11110000) >> 4;
		// 		const color = palette[c];
		// 		const index = (y * 128 + x) * 4;
		// 		image[index + 0] = color[0];
		// 		image[index + 1] = color[1];
		// 		image[index + 2] = color[2];
		// 		image[index + 3] = color[3];
		// 	}
		// }

		for (let i = 0; i < 256 * 128; i++) {
			let c = sprite[Math.floor(i / 2) + 48];
			c = i % 2 == 0 ? c & 0b1111 : (c & 0b11110000) >> 4;
			const color = palette[c];
			const y = Math.floor(i / 256);
			const x = i % 256;

			const index = (y * 256 + x) * 4;
			image[index + 0] = color[0];
			image[index + 1] = color[1];
			image[index + 2] = color[2];
			image[index + 3] = color[3];
		}

		/**const x = tileX * tileWidth + xT;
				const y = tileY * tileHeight + yT;
				const index = (y * width + x) * 4;
				const color = palette[value];
				image[index + 0] = color[0];
				image[index + 1] = color[1];
				image[index + 2] = color[2];
				image[index + 3] = color[3]; */
		
		return image;
	}
}

export class PokemonSprites extends NARC {
	entries: PokemonSpriteEntry[] = [];

	constructor(buffer: Buffer) {
		super(buffer);

		const fileCount = this.fat.data.length; // TODO: make a standard file count method?
		for (let i = 0; i <= fileCount - 20; i += 20) {
			const files: Buffer[] = [];
			for (let j = 0; j < 20; j++) {
				const file = this.getFile(i + j);
				if (file === null) { throw new Error(`file #${i + j} does not exist!`); }
				files.push(file.buffer);
			}

			this.entries.push(new PokemonSpriteEntry(files));
		}
	}
}