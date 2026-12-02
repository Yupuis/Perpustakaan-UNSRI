// Prefill judul & penulis from URL query params
const borrowParams = new URLSearchParams(window.location.search);
const judulParam = borrowParams.get('judul');
const penulisParam = borrowParams.get('penulis');

if (judulParam) {
  const judulInput = document.getElementById('judul');
  if (judulInput) judulInput.value = judulParam.trim();
}

if (penulisParam) {
  const penulisInput = document.getElementById('penulis');
  if (penulisInput) penulisInput.value = penulisParam.trim();
}

// Set min date for date inputs
const today = new Date().toISOString().split('T')[0];
const tanggalPinjam = document.getElementById('tanggal-pinjam');
const tanggalKembali = document.getElementById('tanggal-kembali');

if (tanggalPinjam && tanggalKembali) {
  tanggalPinjam.min = today;
  tanggalPinjam.value = today;
  tanggalKembali.min = today;

  tanggalPinjam.addEventListener('change', function() {
    tanggalKembali.min = this.value;
  });
}

// Form validation + submission
const form = document.getElementById('borrow-form');
const fields = [
  { id: 'nama', errId: 'nama-err', msg: 'Nama wajib diisi.' },
  { id: 'nim', errId: 'nim-err', msg: 'NIM wajib diisi.' },
  { id: 'judul', errId: 'judul-err', msg: 'Judul buku wajib diisi.' },
  { id: 'tanggal-pinjam', errId: 'pinjam-err', msg: 'Tanggal pinjam wajib diisi.' },
  { id: 'tanggal-kembali', errId: 'kembali-err', msg: 'Tanggal kembali wajib diisi.' },
];

function clearErrors() {
  fields.forEach(f => {
    document.getElementById(f.errId).classList.add('hidden');
    document.getElementById(f.id).classList.remove('border-[#9a3412]');
  });
  document.getElementById('form-error').classList.add('hidden');
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    let valid = true;

    fields.forEach(f => {
      const el = document.getElementById(f.id);
      if (!el.value.trim()) {
        document.getElementById(f.errId).textContent = f.msg;
        document.getElementById(f.errId).classList.remove('hidden');
        el.classList.add('border-[#9a3412]');
        valid = false;
      }
    });

    if (!valid) {
      const formError = document.getElementById('form-error');
      formError.classList.remove('hidden');
      formError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const judulBuku = document.getElementById('judul').value.trim();
    const confirmed = confirm(`Apakah Anda yakin ingin mengajukan peminjaman buku "${judulBuku}"?`);
    if (!confirmed) {
      return;
    }

    alert(`Permohonan peminjaman buku "${judulBuku}" berhasil diajukan! Silakan ambil buku di loket peminjaman.`);

    // Success
    form.style.display = 'none';
    const formSuccess = document.getElementById('form-success');
    formSuccess.classList.remove('hidden');
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Inline validation on blur
  fields.forEach(f => {
    document.getElementById(f.id).addEventListener('blur', function() {
      if (this.value.trim()) {
        document.getElementById(f.errId).classList.add('hidden');
        this.classList.remove('border-[#9a3412]');
      }
    });
  });
}
