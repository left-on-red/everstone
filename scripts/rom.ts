import { join, normalize } from 'node:path';
import { type FileHandle, writeFile, readFile, unlink, mkdir, rm } from 'node:fs/promises';
import { NARC, NCLR, NCER, NCGR } from '@/lib/ntrfs/files';
import NitroRom from '@/lib/ntrfs/NitroRom';
import { PNG } from 'pngjs';
import { PokemonSprites } from '@/lib/rom/PokemonSprites';

const root = join(__dirname, '..');

(async () => {
	await rm(join(root, 'test'), { recursive: true, force: true, });
	const ntr = new NitroRom(await readFile(join(root, 'rom.nds')));
	const narcFile = ntr.getFile('/a/0/0/4');
	if (narcFile === null) { return; }

	const sprites = new PokemonSprites(narcFile.buffer);
	const image = sprites.entries[1].getRig(false, false, false);
	const png = new PNG({
		width: 64,
		height: 144,
		bitDepth: 16,
		inputHasAlpha: true,
	});
	png.data = image;
	const buffer = PNG.sync.write(png);
	await writeFile(join(root, 'test.png'), buffer);
	// png.data = Buffer.from(data.data.flat());
	// const buffer = PNG.sync.write(png);
	// await writeFile(join(root, 'test', directoryPath.substring(1), fileName, info.name + '.png'), buffer);
	
	// const narc = new NARC(narcFile.buffer);
	// for (let i = 0; i < narc.fat.data.length; i++) {
	// 	const file = narc.getFile(i);
	// 	if (file === null) { continue; }

	// 	const fileType = file.buffer.toString('ascii', 0, 4);
	// 	if (fileType === 'RECN') {
	// 		new NCER(file.buffer);
	// 	}
	// }

	// async function recurDirectory(directoryPath: string) {
	// 	const currentDirectory = ntr.getDirectory(directoryPath);
	// 	if (currentDirectory === null) { throw new Error(`invalid directory path: "${directoryPath}"`); }

	// 	for (const directoryName of currentDirectory.directories.map(x => x.name)) {
	// 		recurDirectory(`${directoryPath}/${directoryName}`);
	// 	}

	// 	for (const fileName of currentDirectory.files.map(x => x.name)) {
	// 		const fileData = ntr.getFile(`${directoryPath}/${fileName}`);
	// 		if (fileData === null) { throw new Error(`invalid file path: "${directoryPath}/${fileName}"`); }

	// 		const blockName = fileData.buffer.toString('ascii', 0x00, 0x04);
	// 		if (blockName === 'NARC') {
	// 			const narc = new NARC(fileData.buffer);
	// 			//console.log(`${directoryPath}/${fileName}`, narc.fat.data.length);
	// 			for (let i = 0; i < narc.fat.data.length; i++) {
	// 				const narcFile = narc.getFile(i);
	// 				if (narcFile === null) { throw new Error(`invalid file index in "${directoryPath}/${fileName}": ${i}`); }

	// 				const fileType = narcFile.buffer.toString('ascii', 0, 4);
	// 				if (fileType === 'RLCN') {
	// 					const test = new NCLR(narcFile.buffer);
	// 					console.log(test.pltt.palettes);
	// 					process.exit();
	// 				}

	// 				if (fileType === 'RGCN') {
	// 					//console.log('found!!!');
	// 					//console.log(NCGR(narcFile.buffer));
	// 					//process.exit();
	// 				}

	// 				// if (fileType === 'RECN') {
	// 				// 	console.log(NCER(narcFile.buffer).cebk);
	// 				// }
	// 				// if (fileType === 'BTX0') {
	// 				// 	await mkdir(join(root, 'test', directoryPath.substring(1), fileName), { recursive: true, });
	// 				// 	const bank = new NitroTextureBank(narcFile.buffer);
	// 				// 	for (const info of bank.textures) {
	// 				// 		const data = bank.getTexture(info.name);
	// 				// 			const png = new PNG({
	// 				// 				width: data.width,
	// 				// 				height: data.height,
	// 				// 				bitDepth: 16,
	// 				// 				inputHasAlpha: true,
	// 				// 			});
	// 				// 			png.data = Buffer.from(data.data.flat());
	// 				// 			const buffer = PNG.sync.write(png);
	// 				// 			await writeFile(join(root, 'test', directoryPath.substring(1), fileName, info.name + '.png'), buffer);
	// 				// 		}
 
	// 				// 	//console.log(texture.getTexture(texture.textures[0].name));
	// 				// 	//console.log(texture.textures.map(x => x.name));
	// 				// 	// console.log(texture.palettes.map(x => x.name));
	// 				// 	//console.log(texture.paletteInfo.names);
	// 				// 	return;
	// 				// 	//console.log(i);
	// 				// }
	// 				// if (`${directoryPath}/${fileName}` === '/a/0/0/4') {
	// 				// 	console.log(i, narcFile.buffer.toString('ascii', 0, 4));
	// 				// }
	// 			}
	// 		}
	// 	}
	// }

	// await recurDirectory('/a');
})();