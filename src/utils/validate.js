// Fungsi validasi form Login/Daftar (ketentuan wajib #5)

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email?.trim()) {
    errors.email = "Email wajib diisi.";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Format email tidak valid.";
  }

  if (!password) {
    errors.password = "Password wajib diisi.";
  } else if (password.length < 6) {
    errors.password = "Password minimal 6 karakter.";
  }

  return errors;
}

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = validateLogin({ email, password });

  if (!name?.trim()) {
    errors.name = "Nama wajib diisi.";
  } else if (name.trim().length < 3) {
    errors.name = "Nama minimal 3 karakter.";
  }

  if (confirmPassword !== undefined) {
    if (!confirmPassword) {
      errors.confirmPassword = "Konfirmasi password wajib diisi.";
    } else if (confirmPassword !== password) {
      errors.confirmPassword = "Konfirmasi password tidak sama.";
    }
  }

  return errors;
}
