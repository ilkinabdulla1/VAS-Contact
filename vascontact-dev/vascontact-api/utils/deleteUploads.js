const fs = require('fs');

const deleteUploads = (filePath) => {
    const newfilePath = filePath.slice(1);

    fs.unlink(newfilePath, (err => {
        if (err) {
            console.log(err)
        }
    }))

}

module.exports = deleteUploads