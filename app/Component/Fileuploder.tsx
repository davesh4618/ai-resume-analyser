import {useCallback, useState} from 'react';
import {useDropzone} from "react-dropzone";

const formatSize = (bytes: number): string => {
    const units = ['KB', 'MB', 'GB'];
    let size = bytes / 1024;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }

    return `${size.toFixed(2)} ${units[unitIndex]}`;
};

interface FileUploadProps {
    onFileSelect?: (file: File | null) => void;
}


const Fileuploder = ({onFileSelect}:FileUploadProps) => {
    const [file, setFile] = useState<File | null>(null);
    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0] || null;

        setFile(file);
        onFileSelect?.(file)
    }, [onFileSelect]);

    const {getRootProps, getInputProps, isDragActive, acceptedFiles} = useDropzone({
        onDrop,
        multiple: false,
        accept :{'application/pdf': ['.pdf']},
        maxSize:20*1024*1024
    })
    return (
        <div className="w-full gradient-border">

           <div {...getRootProps()}>
                    <input {...getInputProps()} />
               <div className="space-y-4 cursor-pointer">

                   {file?(
                       <div className="uploader-selected-file" onClick={(e)=>e.stopPropagation()}>
                           <img src="/images/pdf.png" alt="pdf" className="size-10" />
                           <div className="flex items-center space-x-3">

                               <div>
                                   <p className="text-sm  font-medium text-gray-700 truncate max-w-xs">{file.name}</p>
                                   <p className="text-sm text-gray-500">{formatSize(file.size)}</p>
                               </div>
                           </div>
                           <button className="p-2 cursor-pointer " onClick={(e)=>
                           onFileSelect?.(null)}>
                               <img src="/icons/cross.svg" alt="remove" className="w-4 h-4" />
                           </button>
                       </div>
                       ):(
                        <div>
                            <div className="mx-auto w-16 h-16 flex items-center justify-center">
                                <img src="/icons/info.svg" alt="upload" className="size-20"/>
                            </div>
                                <p className="text-lg text-gray-500">
                                    <span className="font-semibold">
                                        click ton upload

                                    </span>or drag and drop
                                </p>
                            <p className="text-lg text-gray-500">pdf (max 20mb)</p>
                        </div>
                   )}
               </div>

           </div>
        </div>
    );
};

export default Fileuploder;