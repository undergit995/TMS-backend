import multer from "multer";

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'uploads/')
    },
    filename:(req,file,cb)=>{
        const name=Date.now()+'_'+file.originalname
        cb(null,name)
    }
})

const details= multer({storage})

export default details