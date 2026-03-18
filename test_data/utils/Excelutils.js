const XLSX = require('xlsx')

function readFromExcel(filePath,sheetName){

const workbook = XLSX.readFile(filePath);

const sheet = workbook.sheetName(sheetName);

 //Convert sheet to JSON 
 
return XLSX.utils.sheet_to_json(sheet)
}
module.exports={readFromExcel}