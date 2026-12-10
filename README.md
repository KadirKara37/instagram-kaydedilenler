# Kaydedilenler Tek Sayfa

Instagram'da kaydettiğin her şeyi, en eskisine kadar, tek bir panelde gösteren Chrome eklentisi.

- Tüm kaydedilenler tek ızgarada; "Eskiden yeniye" ya da ↓ ile en dibe tek tık.
- Kutuya tıklayınca gönderi panelin içinde açılır: video oynar, albüm kaydırılır, ← → ile sıradakine geçilir.
- Kullanıcı adı ve açıklamada arama, tür süzgeci, kutu boyutu.
- Liste tarayıcıda saklanır; hiçbir veri dışarı gönderilmez.

## Kurulum

1. [Git'i kur](https://git-scm.com/download/win) (kurulu değilse).
2. Bu depoyu bilgisayarına indir:
   ```
   git clone https://github.com/KadirKara37/instagram-kaydedilenler.git
   ```
3. Chrome'da `chrome://extensions` sayfasını aç, sağ üstten **Geliştirici modu**nu aç.
4. **Paketlenmemiş öğe yükle**'ye bas ve indirdiğin klasörü seç.
5. Yapboz simgesinden eklentiyi araç çubuğuna sabitle.

Klasörü sonradan taşıma ya da silme; Chrome eklentiyi doğrudan o klasörden yükler.

## Güncelleme

1. Klasördeki `Guncelle.bat` dosyasına çift tıkla.
2. `chrome://extensions` sayfasında eklentinin kartındaki yenile (↻) düğmesine bas.
3. Instagram sekmesini yenile.

Git kullanmak istemiyorsan: GitHub sayfasında **Code → Download ZIP** ile indir, klasörün içindekileri eski klasörün üzerine çıkar ve aynı şekilde ↻ düğmesine bas.

## Kullanım

- Araç çubuğundaki simgeye ya da `Alt+Shift+K`'ya bas.
- Instagram'ın kaydedilenler sayfasındayken alt ortada da bir kısayol düğmesi çıkar.
- İlk yükleme yavaştır (1.000 gönderi kabaca 1,5 dakika); sonraki açılışlarda liste hemen gelir.
- Kaydını kaldırdığın gönderiler "Baştan yükle"ye basana kadar listede kalır.

## Not

Eklenti Instagram'ın kendi sitesinin kullandığı, belgelenmemiş iç adresi kullanır. Instagram bunu değiştirirse bozulabilir.
