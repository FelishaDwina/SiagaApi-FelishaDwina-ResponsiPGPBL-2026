
import { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { WebView } from 'react-native-webview';
import * as Location from 'expo-location';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FormTitik from './FormTitik';
import {
  useTitik,
  Titik,
  Posisi,
  JENIS,
  Jenis,
  warna,
} from './firebase';

// ==================================================
// HTML LEAFLET
// ==================================================

const HTML = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<style>
* {
  box-sizing: border-box;
}

html, body, #map {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}

/* MARKER TITIK */
.pin {
  width: 42px;
  height: 42px;
  border-radius: 50% 50% 50% 5px;
  transform: rotate(-45deg);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid white;
  box-shadow: 0 3px 8px rgba(0,0,0,.30);
}

.pin span {
  transform: rotate(45deg);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 27px;
  height: 27px;
}

.pin svg {
  width: 25px;
  height: 25px;
  display: block;
}

/* MARKER LOKASI SAYA */
.lokasi-pulse {
  width: 24px;
  height: 24px;
  background: rgba(33, 150, 243, .20);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lokasi-titik {
  width: 14px;
  height: 14px;
  background: #2196F3;
  border: 3px solid white;
  border-radius: 50%;
  box-shadow: 0 1px 5px rgba(0,0,0,.35);
}

/* POPUP */
.leaflet-popup-content-wrapper {
  border-radius: 12px;
}

.leaflet-control-attribution {
  font-size: 9px !important;
}
</style>
</head>

<body>
<div id="map"></div>

<script>

// ==================================================
// INISIALISASI PETA
// ==================================================

const map = L.map('map', {
  zoomControl: false
}).setView([-7.7956, 110.3695], 16);

L.control.zoom({
  position: 'bottomright'
}).addTo(map);

// ==================================================
// PETA JALAN OPENSTREETMAP
// ==================================================

const jalan = L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }
);

// ==================================================
// PETA SATELIT ESRI
// ==================================================

const satelit = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  {
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri'
  }
);

jalan.addTo(map);

let layerAktif = jalan;

// ==================================================
// LAYER TITIK DAN JALUR
// ==================================================

let markers = L.layerGroup().addTo(map);
let garisLayer = L.layerGroup().addTo(map);
let draftLayer = L.layerGroup().addTo(map);
let lokasiSaya = L.layerGroup().addTo(map);

let filterAktif = null;
let modeGambar = false;
let titikGambar = [];
let dataTitik = [];

// ==================================================
// IKON HIDRAN
// ==================================================

const ikonHidran =
  '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none">' +
  '<path d="M9 3H15V6H17V9H19V12H17V20H7V12H5V9H7V6H9V3Z" fill="white"/>' +
  '<path d="M9 3H15M7 9H17M7 14H17" stroke="#9E1B1B" stroke-width="1.5" stroke-linecap="round"/>' +
  '<path d="M12 3V1" stroke="white" stroke-width="2" stroke-linecap="round"/>' +
  '<circle cx="12" cy="17" r="1.5" fill="#9E1B1B"/>' +
  '</svg>';

// ==================================================
// IKON SUMBER AIR
// ==================================================

const ikonAir =
  '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none">' +
  '<path d="M12 2C12 2 4.5 10.2 4.5 15.2C4.5 19.2 7.7 22 12 22C16.3 22 19.5 19.2 19.5 15.2C19.5 10.2 12 2 12 2Z" fill="white"/>' +
  '<path d="M8.5 15.5C8.5 17.2 9.7 18.5 11.5 18.7" stroke="#1769AA" stroke-width="1.7" stroke-linecap="round"/>' +
  '</svg>';

// ==================================================
// IKON GANG
// ==================================================

const ikonGang =
  '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none">' +
  '<path d="M12 2L22 20H2L12 2Z" fill="white" stroke="white" stroke-width="1" stroke-linejoin="round"/>' +
  '<path d="M12 8V13" stroke="#F26419" stroke-width="2" stroke-linecap="round"/>' +
  '<circle cx="12" cy="16.5" r="1.2" fill="#F26419"/>' +
  '</svg>';

// ==================================================
// KIRIM PESAN KE REACT NATIVE
// ==================================================

function kirim(data) {
  window.ReactNativeWebView.postMessage(
    JSON.stringify(data)
  );
}

// ==================================================
// GANTI JENIS PETA
// ==================================================

function gantiLayer(nama) {
  map.removeLayer(layerAktif);

  layerAktif = nama === 'Satelit'
    ? satelit
    : jalan;

  layerAktif.addTo(map);
}

// ==================================================
// FILTER TITIK
// ==================================================

function setFilter(jenis) {
  filterAktif = jenis;
  setMapData(dataTitik);
}

// ==================================================
// MENAMPILKAN TITIK
// ==================================================

function setMapData(data) {
  dataTitik = data || [];

  markers.clearLayers();
  garisLayer.clearLayers();

  dataTitik.forEach(t => {

    if (filterAktif && t.jenis !== filterAktif) {
      return;
    }

    const warnaTitik =
      t.jenis === 'hidran'
        ? '#9E1B1B'
        : t.jenis === 'air'
        ? '#1769AA'
        : '#F26419';

    const simbol =
      t.jenis === 'hidran'
        ? ikonHidran
        : t.jenis === 'air'
        ? ikonAir
        : ikonGang;

    // JALUR GANG
    if (t.jalur && t.jalur.length > 1) {
      const garis = L.polyline(
        t.jalur.map(p => [
          p.latitude,
          p.longitude
        ]),
        {
          color: (t.lebar || 0) < 3
            ? '#9E1B1B'
            : '#F2B705',
          weight: 7,
          opacity: 0.9,
          lineCap: 'round',
          lineJoin: 'round'
        }
      ).addTo(garisLayer);

      garis.on('click', () => {
        kirim({
          type: 'info',
          titik: t
        });
      });
    }

    // MARKER
    const icon = L.divIcon({
      className: '',
      html:
        '<div class="pin" style="background:' +
        warnaTitik +
        '">' +
        '<span>' +
        simbol +
        '</span>' +
        '</div>',
      iconSize: [42, 42],
      iconAnchor: [21, 39]
    });

    const marker = L.marker(
      [t.latitude, t.longitude],
      { icon }
    ).addTo(markers);

    marker.on('click', () => {
      kirim({
        type: 'info',
        titik: t
      });
    });

  });
}

// ==================================================
// MODE MENGGAMBAR GANG
// ==================================================

function setDrawMode(status) {
  if (modeGambar === status) return;

  modeGambar = status;

  titikGambar = [];

  if (!status) {
    draftLayer.clearLayers();
  }
}

// ==================================================
// MENAMPILKAN GARIS SEMENTARA
// ==================================================

function setDraftLine(points) {
  draftLayer.clearLayers();

  if (!points || points.length === 0) return;

  const coords = points.map(p => [
    p.latitude,
    p.longitude
  ]);

  if (coords.length > 1) {
    L.polyline(coords, {
      color: '#231F20',
      weight: 5,
      dashArray: '8, 8',
      lineCap: 'round'
    }).addTo(draftLayer);
  }

  coords.forEach(p => {
    L.circleMarker(p, {
      radius: 6,
      color: '#231F20',
      fillColor: '#F2B705',
      fillOpacity: 1,
      weight: 2
    }).addTo(draftLayer);
  });
}

// ==================================================
// FOKUS KE TITIK
// ==================================================

function fokus(latitude, longitude) {
  map.setView(
    [latitude, longitude],
    19,
    { animate: true }
  );
}

// ==================================================
// MENAMPILKAN LOKASI SAYA
// ==================================================

function tampilkanLokasi(latitude, longitude) {
  lokasiSaya.clearLayers();

  const posisi = [latitude, longitude];

  // Lingkaran akurasi lokasi
  L.circle(posisi, {
    radius: 25,
    color: '#2196F3',
    weight: 1,
    fillColor: '#2196F3',
    fillOpacity: 0.15
  }).addTo(lokasiSaya);

  // Titik biru posisi HP
  const iconLokasi = L.divIcon({
    className: '',
    html:
      '<div class="lokasi-pulse">' +
      '<div class="lokasi-titik"></div>' +
      '</div>',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });

  L.marker(posisi, {
    icon: iconLokasi,
    interactive: false,
    zIndexOffset: 1000
  }).addTo(lokasiSaya);

  // Arahkan peta
  map.setView(posisi, 18, {
    animate: true
  });
}

// ==================================================
// TAMBAH TITIK DENGAN KLIK KANAN
// ==================================================

map.on('contextmenu', e => {
  if (modeGambar) return;

  kirim({
    type: 'newPoint',
    latitude: e.latlng.lat,
    longitude: e.latlng.lng
  });
});

// ==================================================
// MENGGAMBAR JALUR GANG
// ==================================================

map.on('click', e => {
  if (!modeGambar) return;

  titikGambar.push({
    latitude: e.latlng.lat,
    longitude: e.latlng.lng
  });

  setDraftLine(titikGambar);

  kirim({
    type: 'drawPoint',
    points: titikGambar
  });
});

// ==================================================
// EKSPOS FUNGSI KE WEBVIEW
// ==================================================

window.setMapData = setMapData;
window.setFilter = setFilter;
window.setDrawMode = setDrawMode;
window.setDraftLine = setDraftLine;
window.gantiLayer = gantiLayer;
window.fokus = fokus;
window.tampilkanLokasi = tampilkanLokasi;

// PETA SIAP
kirim({ type: 'ready' });

</script>
</body>
</html>
`;

// ==================================================
// KOMPONEN PETA REACT NATIVE
// ==================================================

export default function Peta({ route }: any) {

  const web = useRef<WebView<{}> | null>(null);

  const data = useTitik();

  const [webSiap, setWebSiap] = useState(false);

  const [layer, setLayer] =
    useState<'Jalan' | 'Satelit'>('Jalan');

  const [filter, setFilter] =
    useState<Jenis | null>(null);

  const [garis, setGaris] =
    useState<Posisi[] | null>(null);

  const [form, setForm] =
    useState<Titik | null>(null);

  const [izin, setIzin] = useState(false);

  // ==================================================
  // KIRIM SCRIPT KE WEBVIEW
  // ==================================================

  const kirimScript = (script: string) => {
    web.current?.injectJavaScript(
      script + ';true;'
    );
  };

  // ==================================================
  // MEMINTA IZIN LOKASI
  // ==================================================

  useEffect(() => {
    Location.requestForegroundPermissionsAsync()
      .then(result => {
        setIzin(result.granted);
      })
      .catch(() => {});
  }, []);

  // ==================================================
  // UPDATE DATA TITIK DAN FILTER
  // ==================================================

  useEffect(() => {
    if (!webSiap) return;

    const json = JSON.stringify(data)
      .replace(/</g, '\\u003c');

    kirimScript(
      'window.setMapData(' +
      json +
      ');window.setFilter(' +
      JSON.stringify(filter) +
      ')'
    );
  }, [data, filter, webSiap]);

  // ==================================================
  // UPDATE GARIS SEMENTARA
  // ==================================================

  useEffect(() => {
    if (!webSiap) return;

    const json = JSON.stringify(garis);

    kirimScript(
      'window.setDrawMode(' +
      (garis !== null) +
      ');window.setDraftLine(' +
      json +
      ')'
    );
  }, [garis, webSiap]);

  // ==================================================
  // FOKUS TITIK DARI HALAMAN DAFTAR
  // ==================================================

  useEffect(() => {
    const f = route?.params?.fokus;

    if (!f || !webSiap) return;

    setFilter(null);

    kirimScript(
      'window.setFilter(null);window.fokus(' +
      f.latitude +
      ',' +
      f.longitude +
      ')'
    );
  }, [route?.params?.fokus, webSiap]);

  // ==================================================
  // MEMBUAT TITIK BARU
  // ==================================================

  const baru = (p: Posisi, jalur?: Posisi[]) => {
    setForm({
      jenis: jalur ? 'gang' : 'hidran',
      nama: '',
      catatan: '',
      lebar: null,
      latitude: p.latitude,
      longitude: p.longitude,
      ...(jalur ? { jalur } : {}),
    });
  };

  // ==================================================
  // MENGAMBIL GPS UNTUK TITIK BARU
  // ==================================================

  const diSini = async () => {
    try {
      let status = izin;

      if (!status) {
        const hasil =
          await Location.requestForegroundPermissionsAsync();

        status = hasil.granted;
        setIzin(status);
      }

      if (!status) {
        Alert.alert(
          'Izin lokasi diperlukan',
          'Aktifkan izin lokasi di pengaturan HP.'
        );
        return;
      }

      const lokasi =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      baru({
        latitude: lokasi.coords.latitude,
        longitude: lokasi.coords.longitude,
      });

    } catch {
      Alert.alert(
        'Lokasi belum terbaca',
        'Nyalakan GPS lalu coba lagi.'
      );
    }
  };

  // ==================================================
  // MENUJU LOKASI SAYA
  // ==================================================

  const keLokasiSaya = async () => {
    try {
      if (!webSiap) {
        Alert.alert(
          'Peta belum siap',
          'Tunggu sampai peta selesai dimuat.'
        );
        return;
      }

      let status = izin;

      if (!status) {
        const hasil =
          await Location.requestForegroundPermissionsAsync();

        status = hasil.granted;
        setIzin(status);
      }

      if (!status) {
        Alert.alert(
          'Izin lokasi diperlukan',
          'Aktifkan izin lokasi agar posisi kamu dapat ditampilkan di peta.'
        );
        return;
      }

      const lokasi =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      const latitude = lokasi.coords.latitude;
      const longitude = lokasi.coords.longitude;

      kirimScript(
        'window.tampilkanLokasi(' +
        latitude +
        ',' +
        longitude +
        ')'
      );

    } catch {
      Alert.alert(
        'Lokasi belum terbaca',
        'Pastikan GPS aktif lalu coba lagi.'
      );
    }
  };

  // ==================================================
  // MENYELESAIKAN GAMBAR GANG
  // ==================================================

  const selesai = () => {
    if (!garis || garis.length < 2) {
      Alert.alert(
        'Jalur belum cukup',
        'Ketuk minimal 2 titik di sepanjang gang.'
      );
      return;
    }

    const jalurSelesai = [...garis];

    setGaris(null);

    baru(jalurSelesai[0], jalurSelesai);
  };

  // ==================================================
  // INFORMASI TITIK
  // ==================================================

  const info = (t: Titik) => {
    Alert.alert(
      t.nama || 'Informasi titik',
      [
        JENIS[t.jenis].label,
        t.jenis === 'gang'
          ? 'Lebar: ' + t.lebar + ' m'
          : '',
        t.catatan || 'Tidak ada catatan tambahan.',
      ].filter(Boolean).join('\n\n')
    );
  };

  // ==================================================
  // PESAN DARI LEAFLET
  // ==================================================

  const pesan = (event: any) => {
    try {
      const msg = JSON.parse(
        event.nativeEvent.data
      );

      if (msg.type === 'ready') {
        setWebSiap(true);
      }

      if (msg.type === 'newPoint') {
        baru({
          latitude: msg.latitude,
          longitude: msg.longitude,
        });
      }

      if (msg.type === 'drawPoint') {
        setGaris(msg.points);
      }

      if (msg.type === 'info') {
        info(msg.titik);
      }

    } catch {
      // Mengabaikan pesan yang tidak valid
    }
  };

  // ==================================================
  // TAMPILAN
  // ==================================================

  return (
    <View style={s.container}>

      {/* PETA LEAFLET */}
      {/* PETA LEAFLET */}
    <WebView
    ref={web}
    source={{ html: HTML }}
    style={s.peta}
    javaScriptEnabled={true}
    domStorageEnabled={true}
    originWhitelist={['*']}
    onMessage={pesan}
    />

      {/* FILTER TITIK */}
      <View style={s.atas}>
        {(Object.keys(JENIS) as Jenis[]).map(k => {

          const aktif = filter === k;

          return (
            <Pressable
              key={k}
              onPress={() =>
                setFilter(aktif ? null : k)
              }
              style={[
                s.chip,
                aktif && {
                  backgroundColor: JENIS[k].warna,
                },
              ]}
            >
              <MaterialCommunityIcons
                name={JENIS[k].ikon}
                size={16}
                color={
                  aktif
                    ? warna.putih
                    : JENIS[k].warna
                }
              />

              <Text
                style={[
                  s.kecil,
                  aktif && {
                    color: warna.putih,
                  },
                ]}
              >
                {JENIS[k].label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* PILIHAN JENIS PETA */}
      <View style={s.layer}>
        {(['Jalan', 'Satelit'] as const).map(l => (
          <Pressable
            key={l}
            onPress={() => {
              setLayer(l);

              kirimScript(
                "window.gantiLayer('" + l + "')"
              );
            }}
            style={[
              s.opsi,
              layer === l && s.opsiAktif,
            ]}
          >
            <Text
              style={[
                s.kecil,
                layer === l && {
                  color: warna.putih,
                },
              ]}
            >
              {l}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* TOMBOL LOKASI SAYA */}
      <Pressable
        style={s.tombolLokasi}
        onPress={keLokasiSaya}
      >
        <MaterialCommunityIcons
          name="crosshairs-gps"
          size={23}
          color={warna.merah}
        />
      </Pressable>

      {/* PETUNJUK GAMBAR GANG */}
      {garis !== null && (
        <View style={s.petunjuk}>
          <MaterialCommunityIcons
            name="gesture-tap"
            size={19}
            color={warna.arang}
          />

          <Text style={s.petunjukText}>
            Ketuk sepanjang jalur gang ({garis.length} titik)
          </Text>
        </View>
      )}

      {/* TOMBOL BAWAH */}
      <View style={s.bawah}>

        <Pressable
          style={s.tombol}
          onPress={
            garis !== null ? selesai : diSini
          }
        >
          <MaterialCommunityIcons
            name={
              garis !== null
                ? 'check'
                : 'crosshairs-gps'
            }
            size={19}
            color={warna.putih}
          />

          <Text style={s.teks}>
            {garis !== null
              ? 'Selesai'
              : 'Titik di sini'}
          </Text>
        </Pressable>

        <Pressable
          style={[
            s.tombol,
            s.tombolGelap,
          ]}
          onPress={() => {
            setGaris(
              garis !== null ? null : []
            );
          }}
        >
          <MaterialCommunityIcons
            name={
              garis !== null
                ? 'close'
                : 'vector-polyline'
            }
            size={19}
            color={warna.putih}
          />

          <Text style={s.teks}>
            {garis !== null
              ? 'Batal'
              : 'Gambar gang'}
          </Text>
        </Pressable>

      </View>

      {/* FORM TITIK */}
      <FormTitik
        awal={form}
        tutup={() => setForm(null)}
      />

    </View>
  );
}

// ==================================================
// STYLE
// ==================================================

const s = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: warna.latar,
  },

  peta: {
    flex: 1,
  },

  atas: {
    position: 'absolute',
    top: 12,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: warna.putih,
    borderRadius: 22,
    paddingHorizontal: 11,
    paddingVertical: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  kecil: {
    fontSize: 11,
    fontWeight: '700',
    color: warna.arang,
  },

  layer: {
    position: 'absolute',
    top: 60,
    right: 10,
    backgroundColor: warna.putih,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 4,
  },

  opsi: {
    paddingHorizontal: 14,
    paddingVertical: 11,
  },

  opsiAktif: {
    backgroundColor: warna.arang,
  },

  tombolLokasi: {
    position: 'absolute',
    right: 12,
    bottom: 95,
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: warna.putih,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  petunjuk: {
    position: 'absolute',
    bottom: 88,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: warna.putih,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    elevation: 3,
  },

  petunjukText: {
    fontSize: 12,
    fontWeight: '700',
    color: warna.arang,
  },

  bawah: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  tombol: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: warna.merah,
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 14,
    elevation: 5,
  },

  tombolGelap: {
    backgroundColor: warna.arang,
  },

  teks: {
    color: warna.putih,
    fontWeight: '800',
    fontSize: 12,
  },

});
