const materi = [

/* 1. PENGERTIAN */
`<h2>1. Pengertian Sistem AC Kendaraan</h2>
<p>
Sistem AC (Air Conditioner) kendaraan adalah suatu sistem pendingin udara
yang berfungsi untuk mengatur suhu, kelembapan, serta sirkulasi udara
di dalam kabin kendaraan agar tercipta kenyamanan bagi pengemudi dan penumpang.
</p>

<p>
Sistem AC bekerja dengan prinsip perpindahan panas, yaitu memindahkan panas
dari udara di dalam kabin ke lingkungan luar kendaraan dengan bantuan zat
pendingin yang disebut <b>refrigeran</b>.
</p>

<p>
Selain memberikan udara dingin, sistem AC kendaraan juga berfungsi untuk
menyaring udara dari debu, mengurangi kelembapan, serta mencegah kaca mobil
berembun saat hujan.
</p>`,

/* 2. MACAM-MACAM AC */
`<h2>2. Macam-Macam Sistem AC pada Mobil</h2>
<p>
Berdasarkan sistem pengaturan dan konstruksinya, AC mobil dibedakan menjadi
beberapa jenis sebagai berikut:
</p>

<ul>
<li><b>AC Manual</b><br>
AC manual dioperasikan secara langsung oleh pengemudi dengan pengaturan
kecepatan blower dan suhu secara manual.</li><br>

<li><b>AC Semi Otomatis</b><br>
Menggunakan sensor suhu, namun beberapa pengaturan masih dilakukan manual.</li><br>

<li><b>AC Otomatis (Climate Control)</b><br>
Sistem AC yang mampu mengatur suhu kabin secara otomatis sesuai suhu yang
diinginkan pengguna.</li><br>

<li><b>AC Dual Zone</b><br>
Memungkinkan pengaturan suhu berbeda antara sisi pengemudi dan penumpang.</li>
</ul>`,

/* 3. KOMPONEN */
`<h2>3. Komponen Sistem AC Kendaraan</h2>
<p>
Sistem AC kendaraan terdiri dari beberapa komponen utama yang saling
terhubung membentuk satu kesatuan sistem pendingin.
</p>

<div class="diagram">

<div class="component">
<b>Kompresor</b>
<p>Mengompres refrigeran dan mengalirkannya ke sistem.</p>
</div>

<div class="component">
<b>Kondensor</b>
<p>Melepaskan panas refrigeran ke udara luar.</p>
</div>

<div class="component">
<b>Receiver Dryer</b>
<p>Menyaring kotoran dan menyerap uap air.</p>
</div>

<div class="component">
<b>Katup Ekspansi</b>
<p>Menurunkan tekanan refrigeran.</p>
</div>

<div class="component">
<b>Evaporator</b>
<p>Menyerap panas dari udara kabin.</p>
</div>

</div>`,

/* 4. FUNGSI */
`<h2>4. Fungsi Masing-Masing Komponen</h2>
<p><b>Kompresor</b> berfungsi sebagai pemompa refrigeran agar bersirkulasi
di dalam sistem AC.</p>

<p><b>Kondensor</b> berfungsi mengubah refrigeran dari bentuk gas panas
menjadi cair dengan cara melepaskan panas.</p>

<p><b>Receiver Dryer</b> berfungsi menyaring kotoran dan menghilangkan
kelembapan dalam refrigeran.</p>

<p><b>Katup Ekspansi</b> berfungsi mengatur jumlah refrigeran yang masuk
ke evaporator.</p>

<p><b>Evaporator</b> berfungsi menyerap panas dari udara kabin sehingga
menghasilkan udara dingin.</p>`,

/* 5. CARA KERJA */
`<h2>5. Cara Kerja Sistem AC Kendaraan</h2>
<p>
Cara kerja sistem AC kendaraan berlangsung dalam suatu siklus tertutup
yang terus berulang selama AC dinyalakan.
</p>

<div class="flow">
<div class="box">Kompresor</div>
<div class="arrow">➜</div>
<div class="box">Kondensor</div>
<div class="arrow">➜</div>
<div class="box">Receiver Dryer</div>
<div class="arrow">➜</div>
<div class="box">Katup Ekspansi</div>
<div class="arrow">➜</div>
<div class="box">Evaporator</div>
</div>

<p>
Refrigeran dikompresi oleh kompresor, didinginkan di kondensor,
disaring oleh receiver dryer, tekanannya diturunkan oleh katup ekspansi,
dan akhirnya menyerap panas di evaporator sebelum kembali ke kompresor.
</p>`,

/* 6. KERUSAKAN + PERAWATAN */
`<h2>6. Kerusakan Umum dan Perawatan Sistem AC</h2>

<h3>Kerusakan yang Sering Terjadi</h3>
<ul>
<li>AC tidak dingin akibat refrigeran berkurang</li>
<li>Kompresor rusak atau macet</li>
<li>Kondensor kotor</li>
<li>Evaporator tersumbat debu</li>
<li>Fan pendingin tidak bekerja</li>
</ul>

<h3>Perawatan AC Kendaraan Sederhana</h3>
<ul>
<li>Menyalakan AC secara rutin</li>
<li>Membersihkan filter kabin</li>
<li>Menjaga kebersihan kondensor</li>
<li>Memeriksa tekanan refrigeran secara berkala</li>
<li>Servis AC secara berkala</li>
</ul>

<p>
Perawatan yang baik akan memperpanjang umur sistem AC dan menjaga kenyamanan
selama berkendara.
</p>`
];

function load(i){
    document.getElementById("content").innerHTML = materi[i];
}

load(0);
