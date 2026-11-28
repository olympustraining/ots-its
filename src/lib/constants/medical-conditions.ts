export interface MedicalConditionItem {
  id: string;
  label: string;
  description?: string;
}

export interface MedicalCategory {
  category: string;
  description: string;
  items: MedicalConditionItem[];
}

export const CATEGORIZED_MEDICAL_CONDITIONS: MedicalCategory[] = [
  {
    category: "Kardiovaskular & Pernapasan",
    description: "Kondisi terkait kesehatan jantung, peredaran darah, dan paru-paru",
    items: [
      { id: "HIPERTENSI", label: "Hipertensi (Tekanan Darah Tinggi)" },
      { id: "HIPOTENSI", label: "Hipotensi (Tekanan Darah Rendah)" },
      { id: "PENYAKIT_JANTUNG", label: "Riwayat Penyakit Jantung / Nyeri Dada" },
      { id: "ASMA", label: "Asma / Sesak Napas" },
    ],
  },
  {
    category: "Tulang, Sendi & Otot (Muskuloskeletal)",
    description: "Riwayat cedera fisik, operasi, atau batasan pergerakan sendi",
    items: [
      { id: "CEDERA_LUTUT", label: "Cedera Lutut (ACL / Meniscus / Nyeri Sendi)" },
      { id: "CEDERA_PUNGGUNG", label: "Saraf Kejepit / Nyeri Punggung Bawah (LBP / HNP)" },
      { id: "CEDERA_BAHU", label: "Cedera Bahu (Dislokasi / Rotator Cuff)" },
      { id: "CEDERA_ENGKEL", label: "Cedera Pergelangan Kaki / Sprain" },
      { id: "RIWAYAT_PATAH_TULANG", label: "Riwayat Patah Tulang / Pasang Pen" },
    ],
  },
  {
    category: "Metabolik & Lainnya",
    description: "Kondisi metabolisme tubuh dan catatan khusus",
    items: [
      { id: "DIABETES", label: "Diabetes Melitus" },
      { id: "KOLESTEROL_TINGGI", label: "Kolesterol Tinggi" },
      { id: "VERTIGO_ANEMIA", label: "Vertigo / Mudah Pusing / Pingsan" },
      { id: "ALERGI", label: "Riwayat Alergi Berat" },
      { id: "KEHAMILAN", label: "Sedang Hamil (Khusus Wanita)" },
    ],
  },
];
