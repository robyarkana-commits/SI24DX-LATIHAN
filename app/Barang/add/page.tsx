import React from 'react'

export default function  Addpage() {
  return (
    <>
    <div className="text-xl font-bold">Halaman Tambah Data Barang</div>
    {/* area form tambah data */}
    <div className="grid grid-cols-2 gap-4">
       <div className="grid grid-rows-2 gap-0">
       <div>kode barang</div>
       <div> 
        <div>
          <input type="text" placeholder="Type here" className="input w-full" />
        </div>
        </div>

        </div>
       <div className="grid grid-rows-2 gap-10">
       <div>Nama barang</div>
        <div>
          <input type="text" placeholder="Type here" className="input" />
        </div>

        </div>
       <div className="grid grid-rows-2 gap-10">
       <div>Harga barang (Rp)</div>
        <div>
          <input type="text" placeholder="Type here" className="input" />
          </div>

        </div>
       <div className="grid grid-rows-2 gap-10">
       <div>Stok barang</div>
        <div>
          <input type="text" placeholder="Type here" className="input" />
        </div>

        </div>
       <div className="grid grid-rows-2 gap-10">
       <div>Keterangan barang</div>
        <div>
          <input type="text" placeholder="Type here" className="input" />
        </div>
        </div>
        
  
        
        
        
        
        
        
        
        
        
        <th>Nama barang</th>
        <th>Harga barang (Rp)</th>
        <th>stok barang</th>
        <th>Keterangan barang</th>
    </div>
    </>
  )
}
