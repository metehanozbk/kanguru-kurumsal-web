import type { DestekKalemi, SurecAdimi } from "../types";

export const FRANCHISE_DESTEKLERI: DestekKalemi[] = [
  {
    ad: "Marka ve Kurumsal Kimlik",
    metin: "Kanguru markasının kullanım hakkı, kurumsal kimlik kılavuzu ve tüm tanıtım materyalleri.",
    aksan: "brand",
  },
  {
    ad: "Akademik Model",
    metin: "Müfredat, ders planları, merkezî deneme ve ölçme–değerlendirme sistemi kullanıma hazır.",
    aksan: "navy",
  },
  {
    ad: "Öğretmen Akademisi",
    metin: "Kadro seçiminde destek, açılış öncesi oryantasyon ve yıl boyu hizmet içi eğitim.",
    aksan: "cyan",
  },
  {
    ad: "Pazarlama ve Kayıt Desteği",
    metin: "Açılış kampanyası, dijital pazarlama yönetimi ve kayıt dönemi saha desteği.",
    aksan: "orange",
  },
  {
    ad: "Yönetim Sistemleri",
    metin: "Okul yönetim yazılımı, veli iletişim platformu ve finansal raporlama altyapısı.",
    aksan: "yellow",
  },
  {
    ad: "Denetim ve Sürekli Gelişim",
    metin: "Dönemlik kalite denetimleri ve kampüsler arası iyi uygulama paylaşımı.",
    aksan: "red",
  },
];

export const FRANCHISE_ADIMLARI: SurecAdimi[] = [
  { no: "01", ad: "Ön Görüşme", metin: "Başvurunuzun değerlendirilmesi ve bölge müsaitlik analizi." },
  { no: "02", ad: "Fizibilite", metin: "Bina, yatırım bütçesi ve öğrenci potansiyeli çalışması." },
  { no: "03", ad: "Sözleşme", metin: "Marka kullanım hakkı ve karşılıklı yükümlülüklerin imzalanması." },
  { no: "04", ad: "Kuruluş ve Açılış", metin: "Kadro seçimi, öğretmen eğitimi, tefrişat ve açılış kampanyası." },
];
