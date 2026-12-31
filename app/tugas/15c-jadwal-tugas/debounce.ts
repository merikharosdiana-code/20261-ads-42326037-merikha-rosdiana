// named export HOF
export function buatDebounce(
  aksi: (kataKunci: string) => void,
  jedaMs: number
) {
  let idTimeout: ReturnType<typeof setTimeout> | undefined;

  // Kembalikan fungsi baru
  return (kataKunci: string) => {
    // Batalkan jadwal sebelumnya sebelum membuat jadwal baru
    if (idTimeout) {
      clearTimeout(idTimeout);
    }

    idTimeout = setTimeout(() => {
      aksi(kataKunci);
    }, jedaMs);
  };
}