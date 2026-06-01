import multer from 'multer'


export const validateFileType = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif']
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error('Invalid file type'), false)
    }
}

const upload = multer({ dest: 'uploads/', fileFilter: validateFileType })


export default upload