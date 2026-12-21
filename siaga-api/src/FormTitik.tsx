
import { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  simpanTitik,
  Titik,
  JENIS,
  Jenis,
  warna,
} from './firebase';

export default function FormTitik({
  awal,
  tutup,
}: {
  awal: Titik | null;
  tutup: () => void;
}) {
  const [jenis, setJenis] = useState<Jenis>('hidran');
  const [nama, setNama] = useState('');
  const [catatan, setCatatan] = useState('');
  const [lebar, setLebar] = useState('');

  useEffect(() => {
    if (!awal) {
      setJenis('hidran');
      setNama('');
      setCatatan('');
      setLebar('');
      return;
    }

    setJenis(awal.jenis);
    setNama(awal.nama);
    setCatatan(awal.catatan);
    setLebar(awal.lebar ? String(awal.lebar) : '');
  }, [awal]);

  if (!awal) return null;

  const simpan = () => {
    const angka = Number(lebar.replace(',', '.'));

    if (!nama.trim()) {
      return Alert.alert('Nama titik belum diisi');
    }

    if (jenis === 'gang' && !(angka > 0)) {
      return Alert.alert('Lebar gang harus lebih dari 0 meter');
    }

    simpanTitik({
      ...awal,
      jenis,
      nama: nama.trim(),
      catatan: catatan.trim(),
      lebar: jenis === 'gang' ? angka : null,
    });

    tutup();
  };

  const pilihan = awal.jalur
    ? ['gang' as Jenis]
    : awal.id
    ? [awal.jenis]
    : ['hidran', 'air'] as Jenis[];

  return (
    <Modal
      transparent
      animationType="slide"
      visible={!!awal}
      onRequestClose={tutup}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={s.latar}
      >
        <Pressable style={s.areaTutup} onPress={tutup} />

        <View style={s.lembar}>
          <View style={s.handle} />

          <View style={s.header}>
            <View>
              <Text style={s.judul}>
                {awal.id ? 'Ubah Titik' : 'Tambah Titik Baru'}
              </Text>
              <Text style={s.subjudul}>
                Lengkapi informasi lokasi di bawah ini.
              </Text>
            </View>

            <Pressable style={s.tutup} onPress={tutup}>
              <MaterialCommunityIcons
                name="close"
                size={21}
                color={warna.arang}
              />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={s.label}>Jenis Lokasi</Text>

            <View style={s.baris}>
              {pilihan.map(k => {
                const aktif = jenis === k;

                return (
                  <Pressable
                    key={k}
                    onPress={() => setJenis(k)}
                    style={[
                      s.pilihan,
                      aktif && {
                        borderColor: JENIS[k].warna,
                        backgroundColor: JENIS[k].warna + '12',
                      },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={JENIS[k].ikon}
                      size={23}
                      color={JENIS[k].warna}
                    />

                    <Text
                      style={[
                        s.pilihanText,
                        aktif && { color: JENIS[k].warna },
                      ]}
                    >
                      {JENIS[k].label}
                    </Text>

                    {aktif && (
                      <MaterialCommunityIcons
                        name="check-circle"
                        size={17}
                        color={JENIS[k].warna}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>

            <Text style={s.label}>Nama Lokasi</Text>

            <TextInput
              style={s.input}
              placeholder="Contoh: Hidran depan balai RW"
              placeholderTextColor="#A39A98"
              value={nama}
              onChangeText={setNama}
            />

            {jenis === 'gang' && (
              <>
                <Text style={s.label}>Lebar Gang</Text>

                <View style={s.inputGroup}>
                  <TextInput
                    style={s.inputLebar}
                    placeholder="Masukkan lebar gang"
                    placeholderTextColor="#A39A98"
                    keyboardType="decimal-pad"
                    value={lebar}
                    onChangeText={setLebar}
                  />
                  <Text style={s.satuan}>Meter (m)</Text>
                </View>

                <Text style={s.bantuan}>
                  Masukkan lebar gang dalam satuan meter.
                </Text>
              </>
            )}

            <Text style={s.label}>Catatan Lokasi</Text>

            <TextInput
              style={[s.input, s.multiline]}
              placeholder="Kondisi, akses, patokan, atau informasi tambahan..."
              placeholderTextColor="#A39A98"
              value={catatan}
              onChangeText={setCatatan}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />

            <Pressable style={s.simpan} onPress={simpan}>
              <MaterialCommunityIcons
                name="content-save-outline"
                size={20}
                color={warna.putih}
              />
              <Text style={s.simpanText}>Simpan Lokasi</Text>
            </Pressable>

            <Pressable style={s.batal} onPress={tutup}>
              <Text style={s.batalText}>Batalkan</Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  latar: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  areaTutup: {
    flex: 1,
  },

  lembar: {
    backgroundColor: warna.latar,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 25,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: '85%',
  },

  handle: {
    width: 42,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#D0C8C5',
    alignSelf: 'center',
    marginBottom: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  judul: {
    color: warna.arang,
    fontSize: 21,
    fontWeight: '900',
  },

  subjudul: {
    color: warna.abu,
    fontSize: 12,
    marginTop: 5,
  },

  tutup: {
    width: 36,
    height: 36,
    backgroundColor: '#EEE9E5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  label: {
    color: warna.arang,
    fontWeight: '800',
    fontSize: 13,
    marginBottom: 9,
    marginTop: 12,
  },

  baris: {
    gap: 9,
  },

  pilihan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    backgroundColor: warna.putih,
    borderRadius: 12,
    padding: 13,
    borderWidth: 1.5,
    borderColor: '#ECE5E1',
  },

  pilihanText: {
    flex: 1,
    color: warna.arang,
    fontWeight: '700',
    fontSize: 13,
  },

  input: {
    backgroundColor: warna.putih,
    color: warna.arang,
    borderWidth: 1,
    borderColor: '#E8DFDB',
    borderRadius: 12,
    padding: 14,
    fontSize: 13,
  },

  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: warna.putih,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8DFDB',
    paddingHorizontal: 14,
  },

  inputLebar: {
    flex: 1,
    color: warna.arang,
    paddingVertical: 14,
    fontSize: 13,
  },

  satuan: {
    color: warna.abu,
    fontSize: 12,
    fontWeight: '700',
  },

  bantuan: {
    color: warna.abu,
    fontSize: 11,
    marginTop: 6,
  },

  multiline: {
    minHeight: 85,
  },

  simpan: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    backgroundColor: warna.merah,
    borderRadius: 13,
    padding: 15,
    marginTop: 23,
    elevation: 3,
  },

  simpanText: {
    color: warna.putih,
    fontSize: 14,
    fontWeight: '900',
  },

  batal: {
    alignItems: 'center',
    padding: 13,
  },

  batalText: {
    color: warna.abu,
    fontWeight: '700',
    fontSize: 13,
  },
});
