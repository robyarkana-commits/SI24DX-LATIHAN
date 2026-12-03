import React from 'react'
import styles from './mahasiswa.module.css'

export default function MahasiswaLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
        <div>Header</div>
        <div>{children}</div>
        <div>Footer</div>
    </div>
  );
}
