
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Alert,
  Linking,
  StyleSheet,
} from 'react-native';
import * as Location from 'expo-location';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FormTitik from './FormTitik';
import { useTitik, hapusTitik, Titik, JENIS, warna } from './firebase';

type Posisi = {
  latitude: number;
  longitude: number;
};

// Rumus Haversine, hasil dalam meter
function jarak(a: Posisi, b: Posisi) {
  const r = Math.PI / 180;

  const h =
    Math.sin(((b.latitude - a.latitude) * r) / 2) ** 2 +
    Math.cos(a.latitude * r) *
      Math.cos(b.latitude * r) *
      Math.sin(((b.longitude - a.longitude) * r) / 2) ** 2;

  return 12742000 * Math.asin(Math.sqrt(h));
}

export default function Daftar({ navigation }: any) {
  const data = useTitik();

  const [cari, setCari] = useState('');
  const [saya, setSaya] = useState<Posisi | null>(null);
  const [form, setForm] = useState<Titik | null>(null);

  // Mengambil lokasi pengguna
  useEffect(() => {
    (async () => {
      const izin = await Location.requestForegroundPermissionsAsync();

      if (izin.granted) {
        const lokasi = await Location.getCurrentPositionAsync({});
        setSaya(lokasi.coords);
      }
    })().catch(() => {});
  }, []);

  // Pencarian dan pengurutan titik
  const tampil = data
    .filter((t) =>
      t.nama.toLowerCase().includes(cari.toLowerCase())
    )
    .sort((a, b) =>
      saya
        ? jarak(saya, a) - jarak(saya, b)
        : a.nama.localeCompare(b.nama)
    );

  // Membuka rute Google Maps
  const rute = (t: Titik) =>
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${t.latitude},${t.longitude}`
    );

  // Menghapus titik
  const hapus = (t: Titik) =>
    Alert.alert('Hapus titik?', t.nama, [
      {
        text: 'Batal',
        style: 'cancel',
      },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => hapusTitik(t.id!),
      },
    ]);

  return (
    <View style={s.container}>

      {/* Kolom Pencarian */}
      <View style={s.searchBox}>
        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color={warna.abu}
        />

        <TextInput
          style={s.cari}
          placeholder="Cari nama titik..."
          placeholderTextColor={warna.abu}
          value={cari}
          onChangeText={setCari}
        />

        {cari.length > 0 && (
          <Pressable onPress={() => setCari('')}>
            <MaterialCommunityIcons
              name="close-circle"
              size={19}
              color={warna.abu}
            />
          </Pressable>
        )}
      </View>

      {/* Informasi Jumlah Titik */}
      <View style={s.headerDaftar}>
        <Text style={s.judulDaftar}>Daftar Lokasi</Text>
        <Text style={s.jumlah}>
          {tampil.length} titik
        </Text>
      </View>

      {/* Daftar Titik */}
      <FlatList
        data={tampil}
        keyExtractor={(t) => t.id!}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}

        ListEmptyComponent={
          <View style={s.kosongBox}>
            <MaterialCommunityIcons
              name="map-marker-off-outline"
              size={48}
              color={warna.abu}
            />

            <Text style={s.kosong}>
              {cari
                ? 'Titik tidak ditemukan.'
                : 'Belum ada titik.'}
            </Text>

            <Text style={s.kosongInfo}>
              Tekan lama pada peta untuk menambahkan titik baru.
            </Text>
          </View>
        }

        renderItem={({ item: t }) => (
          <View style={s.item}>

            {/* Informasi Titik */}
            <Pressable
              style={s.atas}
              onPress={() =>
                navigation.navigate('Peta', {
                  fokus: t,
                  waktu: Date.now(),
                })
              }
            >
              {/* Ikon Jenis Titik */}
              <View
                style={[
                  s.iconBox,
                  {
                    backgroundColor:
                      JENIS[t.jenis].warna + '18',
                  },
                ]}
              >
                <MaterialCommunityIcons
                  name={JENIS[t.jenis].ikon}
                  size={25}
                  color={JENIS[t.jenis].warna}
                />
              </View>

              {/* Detail Titik */}
              <View style={s.detail}>
                <Text style={s.nama}>
                  {t.nama}
                </Text>

                <Text style={s.info}>
                  {JENIS[t.jenis].label}
                  {saya
                    ? ` • ${Math.round(jarak(saya, t))} m dari sini`
                    : ''}
                </Text>

                {t.jenis === 'gang' && (
                  <Text style={s.lebar}>
                    Lebar {t.lebar} m
                  </Text>
                )}

                {!!t.catatan && (
                  <Text style={s.catatan}>
                    {t.catatan}
                  </Text>
                )}
              </View>

              {/* Ikon Arah */}
              <MaterialCommunityIcons
                name="chevron-right"
                size={21}
                color="#B0B7C3"
              />
            </Pressable>

            {/* Garis Pemisah */}
            <View style={s.pemisah} />

            {/* Tombol Aksi */}
            <View style={s.aksi}>

              <Pressable
                style={s.tombolAksi}
                onPress={() => rute(t)}
              >
                <MaterialCommunityIcons
                  name="navigation-variant-outline"
                  size={17}
                  color="#3976C5"
                />
                <Text style={[s.link, { color: '#3976C5' }]}>
                  Rute
                </Text>
              </Pressable>

              <Pressable
                style={s.tombolAksi}
                onPress={() => setForm(t)}
              >
                <MaterialCommunityIcons
                  name="pencil-outline"
                  size={17}
                  color="#667085"
                />
                <Text style={[s.link, { color: '#667085' }]}>
                  Ubah
                </Text>
              </Pressable>

              <Pressable
                style={s.tombolAksi}
                onPress={() => hapus(t)}
              >
                <MaterialCommunityIcons
                  name="trash-can-outline"
                  size={17}
                  color="#D9534F"
                />
                <Text style={[s.link, { color: '#D9534F' }]}>
                  Hapus
                </Text>
              </Pressable>

            </View>
          </View>
        )}
      />

      {/* Form Tambah dan Edit Titik */}
      <FormTitik
        awal={form}
        tutup={() => setForm(null)}
      />

    </View>
  );
}

// ===============================
// STYLING
// ===============================

const s = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: warna.latar,
  },

  // Pencarian
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: warna.putih,
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 18,
    paddingHorizontal: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8EAF0',

    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },

  cari: {
    flex: 1,
    paddingVertical: 13,
    paddingHorizontal: 10,
    color: warna.arang,
    fontSize: 14,
  },

  // Header Daftar
  headerDaftar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 18,
    marginBottom: 12,
  },

  judulDaftar: {
    fontSize: 16,
    fontWeight: '800',
    color: warna.arang,
  },

  jumlah: {
    fontSize: 12,
    fontWeight: '600',
    color: warna.abu,
  },

  // FlatList
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    flexGrow: 1,
  },

  // Card Titik
  item: {
    backgroundColor: warna.putih,
    marginBottom: 14,
    padding: 15,
    borderRadius: 16,

    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 7,
  },

  // Bagian Informasi
  atas: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  detail: {
    flex: 1,
  },

  nama: {
    fontSize: 16,
    fontWeight: '700',
    color: warna.arang,
  },

  info: {
    color: warna.abu,
    fontSize: 12,
    marginTop: 5,
  },

  lebar: {
    color: warna.merah,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },

  catatan: {
    color: warna.abu,
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },

  // Garis Pemisah
  pemisah: {
    height: 1,
    backgroundColor: '#EEF0F3',
    marginTop: 14,
    marginBottom: 9,
  },

  // Tombol Aksi
  aksi: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 18,
  },

  tombolAksi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 5,
  },

  link: {
    fontSize: 12,
    fontWeight: '700',
  },

  // Tampilan Kosong
  kosongBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingVertical: 60,
  },

  kosong: {
    textAlign: 'center',
    color: warna.arang,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 12,
  },

  kosongInfo: {
    textAlign: 'center',
    color: warna.abu,
    fontSize: 12,
    marginTop: 7,
    lineHeight: 19,
  },

});
