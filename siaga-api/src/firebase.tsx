import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';

export const warna = {
  merah: '#9E1B1B', oranye: '#F26419', kuning: '#F2B705', biru: '#1769AA',
  arang: '#231F20', latar: '#FBF6F2', putih: '#FFFFFF', abu: '#6F6361',
};

export type Jenis = 'hidran' | 'air' | 'gang';
export type Posisi = { latitude: number; longitude: number };

// nama ikon bisa diganti, cari di https://icons.expo.fyi (MaterialCommunityIcons)
export const JENIS = {
  hidran: { label: 'Hidran', warna: warna.merah, ikon: 'fire-hydrant' },
  air: { label: 'Sumber air', warna: warna.biru, ikon: 'water' },
  gang: { label: 'Gang sempit', warna: warna.oranye, ikon: 'alert' },
} as const;

// GANTI dengan config dari Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyA-9HVBXGoGdOelSIyeUObpZauyrsJ1Wsk",
    authDomain: "siaga-api-a73cf.firebaseapp.com",
    projectId: "siaga-api-a73cf",
    storageBucket: "siaga-api-a73cf.firebasestorage.app",
    messagingSenderId: "404153380266",
    appId: "1:404153380266:web:5bc4c02f79883fb8d30fd3",
    measurementId: "G-MGZ2QR6GE9"
};

const db = getFirestore(initializeApp(firebaseConfig));

export type Titik = {
  id?: string;
  jenis: Jenis;
  nama: string;
  catatan: string;
  lebar: number | null;
  latitude: number;
  longitude: number;
  jalur?: Posisi[]; // khusus gang: garis di peta
};

const gagal = (e: Error) => Alert.alert('Gagal terhubung ke database', e.message);

export function useTitik() {
  const [data, setData] = useState<Titik[]>([]);
  useEffect(
    () => onSnapshot(collection(db, 'titik'),
      (s) => setData(s.docs.map((d) => ({ ...(d.data() as Titik), id: d.id }))), gagal),
    []
  );
  return data;
}

export function simpanTitik({ id, ...isi }: Titik) {
  const tugas = id
    ? updateDoc(doc(db, 'titik', id), isi)
    : addDoc(collection(db, 'titik'), { ...isi, dibuat: serverTimestamp() });
  tugas.catch(gagal);
}

export const hapusTitik = (id: string) => deleteDoc(doc(db, 'titik', id)).catch(gagal);