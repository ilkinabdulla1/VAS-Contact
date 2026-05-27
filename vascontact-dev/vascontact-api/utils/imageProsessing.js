const sharp = require("sharp");
const moment = require('moment')

const resizeImage = async (req) => {
    if (req.files) {
        const filesArray = [];
        const fieldnamesObject = {};
        // Loop through each file in req.files and add it to the array
        for (const fileKey in req.files) {
            const file = req.files[fileKey];
            filesArray.push(file);
        }

        filesArray.map((file) => {
            for (let i = 0; i < file.length; i++) {
                file[i].filename = `${(moment().format().split('T').join('_').replace(/:/g, '-') + '-' + file[i].originalname).replace(/ /g, '').split('.')[0]}.jpg`;

                if (!Array.isArray(fieldnamesObject[file[i].fieldname])) {
                    fieldnamesObject[file[i].fieldname] = [];
                    fieldnamesObject[file[i].fieldname].push(`http://${req.get('host')}/uploads/${file[i].filename}`)
                }else {
                    fieldnamesObject[file[i].fieldname].push(`http://${req.get('host')}/uploads/${file[i].filename}`)
                }
            }
        })
        req.body = { ...req.body, ...fieldnamesObject };

        filesArray.map(async (file) => {
            for (let i = 0; i < file.length; i++) {
                await sharp(file[i].buffer)
                    //.resize(500, 500, { mozjpeg: true }) // mozjpeg used for compression
                    .toFormat('jpeg')
                    .jpeg({ quality: 90 })
                    .toFile(`uploads/${file[i].filename}`);
            }
        })
    }
};

module.exports = { resizeImage }