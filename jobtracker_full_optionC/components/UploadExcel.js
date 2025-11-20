
import { useRef, useState } from 'react';
import * as XLSX from 'xlsx';

export default function UploadExcel({onImport}){
  const ref = useRef();
  const [name,setName]=useState('');

  function handleFile(e){
    const f = e.target.files[0];
    if(!f) return;
    setName(f.name);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target.result;
      const workbook = XLSX.read(data, {type:'binary'});
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(worksheet, {defval: ''});
      // json is array of objects; send to parent
      onImport(json);
    };
    reader.readAsBinaryString(f);
  }

  return (
    <div className='card'>
      <h3>Import Excel</h3>
      <input type='file' accept='.xlsx,.xls' onChange={handleFile} ref={ref} />
      <div>{name}</div>
      <p>Excel columns expected (any order): JobRef, Importer, ReceivedTime, Type, ETD, Status, AllocatedBy, AllocatedTo, QueryDetails</p>
    </div>
  )
}
