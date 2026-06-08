import fs from "fs/promises"
import path from "path"

const checkExists = async (filePath) => {  // ✅ Changed parameter name
    try {
        await fs.access(filePath);
        return true;
    } catch {
        return false;
    }
};

let ls = await fs.readdir(".")

for (const element of ls) {
    let stat = await fs.stat(element)
    
    if (stat.isFile()) {  // ✅ No await needed
        let extension = path.extname(element)
        
        // Skip .js and .json files
        if (extension === ".js" || extension === ".json") {
            continue;
        }
        
        // Get folder name (extension without the dot)
        let folderName = extension.slice(1)
        
        if (folderName.length === 0) {
            continue;  // Skip files without extension
        }
        
        console.log(`Processing file: ${element}, moving to folder: ${folderName}`)
        
        // Create full path for the destination folder
        const folderPath = path.join('.', folderName)
        console.log(folderPath)
        
        // Check if folder exists
        if (await checkExists(folderPath)) {
            let folderStat = await fs.stat(folderPath)
            
            if (!folderStat.isDirectory()) {  // ✅ No await needed
                console.log(`${folderPath} exists but is not a directory!`)
                continue;
            }
        } else {
            // Create folder if it doesn't exist
            await fs.mkdir(folderPath, { recursive: true })
            console.log(`Created folder: ${folderPath}`)
        }
        
        // Move file to folder
        const destination = path.join(folderPath, element)
        await fs.rename(element, destination)  // ✅ Added await
        console.log(`Moved ${element} to ${destination}`)
    }
}