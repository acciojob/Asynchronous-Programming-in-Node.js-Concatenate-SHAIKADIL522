const fs = require('fs');

const filePaths = process.argv.slice(2);

async function main() {
  let contents;
  try {
    contents = await Promise.all(
      filePaths.map(async (filePath) => {
        try {
          return await fs.promises.readFile(filePath, 'utf8');
        } catch (err) {
          console.error(`Error reading file ${filePath}: ${err}`);
          throw err;
        }
      })
    );
  } catch {
    process.exitCode = 1;
    return;
  }

  try {
    await fs.promises.writeFile('output.txt', contents.join(''));
    console.log('Concatenated content written to output.txt');
  } catch (err) {
    console.error(`Error writing file: ${err}`);
    process.exitCode = 1;
  }
}

main();