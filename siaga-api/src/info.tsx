
import {
  ScrollView,
  View,
  Text,
  Image,
  Pressable,
  Linking,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTitik, JENIS, Jenis, warna } from './firebase';

const jenis = Object.keys(JENIS) as Jenis[];

const PANDUAN = {
  hidran: {
    fungsi: 'Hidran merupakan titik penyedia air bertekanan yang dapat digunakan petugas pemadam kebakaran untuk menyambungkan selang pemadam.',
    penting: 'Pastikan akses menuju hidran tidak terhalang kendaraan atau bangunan. Perhatikan kondisi fisik, ketersediaan air, dan kemudahan aksesnya.',
  },

  air: {
    fungsi: 'Sumber air merupakan lokasi cadangan air yang dapat dimanfaatkan untuk membantu proses pemadaman, seperti sungai, kolam, embung, tandon, atau sumur besar.',
    penting: 'Perhatikan ketersediaan dan volume air, akses kendaraan pemadam, serta kemungkinan lokasi untuk menempatkan dan mengoperasikan pompa.',
  },

  gang: {
    fungsi: 'Gang sempit merupakan jalur lingkungan yang memiliki keterbatasan lebar sehingga dapat menghambat akses kendaraan pemadam kebakaran.',
    penting: 'Catat lebar gang, kondisi permukaan jalan, hambatan di sepanjang jalur, dan kemungkinan akses alternatif. Jalur dengan lebar kurang dari 3 meter ditandai merah pada peta.',
  },
};

export function Beranda({ navigation }: any) {
  const data = useTitik();

  return (
    <ScrollView
      style={s.layar}
      contentContainerStyle={s.konten}
      showsVerticalScrollIndicator={false}
    >

      {/* Header */}
      <View style={s.kepala}>
        <Image
          source={require('../assets/icon.jpg')}
          style={s.logo}
          resizeMode="contain"
        />

        <Text style={s.nama}>SiagaApi</Text>

        <Text style={s.slogan}>
          Informasi lokasi sumber air dan akses jalan
          untuk mendukung kesiapsiagaan kebakaran.
        </Text>
      </View>

      {/* Tombol Darurat */}
      <Pressable
        style={s.darurat}
        onPress={() => Linking.openURL('tel:113')}
      >
        <View style={s.daruratIkon}>
          <MaterialCommunityIcons
            name="phone-alert"
            size={25}
            color={warna.arang}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={s.daruratJudul}>
            Hubungi Pemadam Kebakaran
          </Text>

          <Text style={s.daruratInfo}>
            Tekan untuk menghubungi layanan 113
          </Text>
        </View>

        <MaterialCommunityIcons
          name="chevron-right"
          size={23}
          color={warna.arang}
        />
      </Pressable>

      {/* Ringkasan Data */}
      <View style={s.judulBagian}>
        <Text style={s.judul}>Ringkasan Lokasi</Text>

        <Text style={s.subjudul}>
          Data titik yang telah terdaftar
        </Text>
      </View>

      <View style={s.total}>
        <MaterialCommunityIcons
          name="map-marker-multiple"
          size={27}
          color={warna.merah}
        />

        <View>
          <Text style={s.totalAngka}>
            {data.length}
          </Text>

          <Text style={s.totalLabel}>
            Total titik terdata
          </Text>
        </View>
      </View>

      {/* Kategori Titik */}
      <View style={s.judulBagian}>
        <Text style={s.judul}>Kategori Lokasi</Text>

        <Text style={s.subjudul}>
          Pilih kategori untuk melihat daftar lokasi
        </Text>
      </View>

      {jenis.map(k => (
        <Pressable
          key={k}
          style={s.kartu}
          onPress={() =>
            navigation.navigate('Daftar')
          }
        >
          <View
            style={[
              s.iconBox,
              { backgroundColor: JENIS[k].warna + '18' },
            ]}
          >
            <MaterialCommunityIcons
              name={JENIS[k].ikon}
              size={25}
              color={JENIS[k].warna}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={s.kartuJudul}>
              {JENIS[k].label}
            </Text>

            <Text style={s.kartuInfo}>
              Lihat lokasi terdaftar
            </Text>
          </View>

          <Text
            style={[
              s.angka,
              { color: JENIS[k].warna },
            ]}
          >
            {data.filter(t => t.jenis === k).length}
          </Text>

          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color="#A0A0A0"
          />
        </Pressable>
      ))}

    </ScrollView>
  );
}

export function Panduan() {
  return (
    <ScrollView
      style={s.layar}
      contentContainerStyle={s.kontenPanduan}
      showsVerticalScrollIndicator={false}
    >
      <View style={s.intro}>
        <Text style={s.judulIntro}>
          Panduan Informasi
        </Text>

        <Text style={s.subIntro}>
          Kenali fasilitas air dan akses jalan yang
          berperan dalam penanganan kebakaran.
        </Text>
      </View>

      {jenis.map(k => (
        <View key={k} style={s.panduanCard}>

          <View style={s.panduanKepala}>
            <View
              style={[
                s.iconBox,
                { backgroundColor: JENIS[k].warna + '18' },
              ]}
            >
              <MaterialCommunityIcons
                name={JENIS[k].ikon}
                size={26}
                color={JENIS[k].warna}
              />
            </View>

            <Text style={s.kartuJudul}>
              {JENIS[k].label}
            </Text>
          </View>

          <Text style={s.labelKecil}>
            PENGERTIAN DAN FUNGSI
          </Text>

          <Text style={s.isi}>
            {PANDUAN[k].fungsi}
          </Text>

          <View style={s.pemisah} />

          <Text style={s.labelKecil}>
            HAL YANG PERLU DIPERHATIKAN
          </Text>

          <Text style={s.isi}>
            {PANDUAN[k].penting}
          </Text>

        </View>
      ))}

      {/* Panduan Darurat */}
      <View style={s.daruratCard}>
        <View style={s.panduanKepala}>
          <MaterialCommunityIcons
            name="fire-alert"
            size={28}
            color={warna.merah}
          />

          <Text style={s.daruratCardJudul}>
            Saat Terjadi Kebakaran
          </Text>
        </View>

        {[
          'Beritahu warga sekitar dan segera menjauh dari sumber api.',
          'Hubungi pemadam kebakaran melalui nomor darurat yang berlaku di wilayah setempat.',
          'Matikan sumber listrik atau gas hanya jika aman dilakukan.',
          'Hindari menghalangi akses jalan dan jalur masuk petugas pemadam.',
          'Jangan kembali ke lokasi sebelum dinyatakan aman oleh petugas.',
        ].map((item, i) => (
          <View key={i} style={s.langkah}>
            <View style={s.nomor}>
              <Text style={s.nomorText}>
                {i + 1}
              </Text>
            </View>

            <Text style={s.isiLangkah}>
              {item}
            </Text>
          </View>
        ))}

        <Text style={s.peringatan}>
          Utamakan keselamatan diri. Jangan mencoba
          memadamkan api besar tanpa peralatan dan
          pelatihan yang memadai.
        </Text>
      </View>

    </ScrollView>
  );
}

const s = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: warna.latar,
  },

  konten: {
    paddingBottom: 25,
  },

  kepala: {
    backgroundColor: warna.merah,
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 32,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  logo: {
    width: 86,
    height: 86,
    borderRadius: 22,
    backgroundColor: warna.putih,
  },

  nama: {
    color: warna.putih,
    fontSize: 30,
    fontWeight: '900',
    marginTop: 12,
  },

  slogan: {
    color: '#F9EAEA',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
  },

  darurat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: warna.kuning,
    marginHorizontal: 16,
    marginTop: 18,
    padding: 15,
    borderRadius: 16,
    elevation: 3,
  },

  daruratIkon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#FFFFFF55',
    alignItems: 'center',
    justifyContent: 'center',
  },

  daruratJudul: {
    color: warna.arang,
    fontSize: 14,
    fontWeight: '800',
  },

  daruratInfo: {
    color: warna.arang,
    fontSize: 11,
    marginTop: 4,
  },

  judulBagian: {
    marginHorizontal: 18,
    marginTop: 24,
    marginBottom: 12,
  },

  judul: {
    fontSize: 17,
    fontWeight: '800',
    color: warna.arang,
  },

  subjudul: {
    color: warna.abu,
    fontSize: 12,
    marginTop: 4,
  },

  total: {
    marginHorizontal: 16,
    backgroundColor: warna.putih,
    borderRadius: 15,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    elevation: 2,
  },

  totalAngka: {
    fontSize: 24,
    fontWeight: '900',
    color: warna.arang,
  },

  totalLabel: {
    color: warna.abu,
    fontSize: 12,
  },

  kartu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: warna.putih,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    borderRadius: 15,
    elevation: 2,
  },

  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  kartuJudul: {
    fontSize: 15,
    fontWeight: '800',
    color: warna.arang,
    flex: 1,
  },

  kartuInfo: {
    color: warna.abu,
    fontSize: 11,
    marginTop: 4,
  },

  angka: {
    fontSize: 23,
    fontWeight: '900',
  },

  // Panduan
  kontenPanduan: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
  },

  intro: {
    marginBottom: 18,
  },

  judulIntro: {
    color: warna.arang,
    fontSize: 21,
    fontWeight: '900',
  },

  subIntro: {
    color: warna.abu,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },

  panduanCard: {
    backgroundColor: warna.putih,
    padding: 17,
    borderRadius: 16,
    marginBottom: 14,
    elevation: 3,
  },

  panduanKepala: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },

  labelKecil: {
    color: warna.merah,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.7,
    marginBottom: 6,
  },

  isi: {
    color: warna.abu,
    fontSize: 12,
    lineHeight: 20,
  },

  pemisah: {
    height: 1,
    backgroundColor: '#ECECEC',
    marginVertical: 13,
  },

  daruratCard: {
    backgroundColor: warna.putih,
    padding: 17,
    borderRadius: 16,
    marginTop: 3,
    elevation: 3,
  },

  daruratCardJudul: {
    color: warna.arang,
    fontSize: 16,
    fontWeight: '900',
  },

  langkah: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 14,
  },

  nomor: {
    width: 25,
    height: 25,
    borderRadius: 9,
    backgroundColor: '#FCEAEA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  nomorText: {
    color: warna.merah,
    fontSize: 12,
    fontWeight: '900',
  },

  isiLangkah: {
    flex: 1,
    color: warna.arang,
    fontSize: 12,
    lineHeight: 19,
  },

  peringatan: {
    backgroundColor: '#FFF5E3',
    color: '#815B16',
    padding: 12,
    borderRadius: 10,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },
});
