// 你的斯德哥爾摩旅行。trip.html 每 1.5 秒讀一次這個檔案，存檔後頁面會自己更新。
// 格式寫在 README.md。「window.ITINERARY =」後面必須是一個 JSON 物件（鍵名加雙引號、最後一項後面不加逗號）。
// 9/12 13:45 抵達；9/20 15:35 由斯德哥爾摩離境，搭已購阿聯酋航空經杜拜回台北。
// 行程採瑞典當地時間，住宿與餐費為估算，地圖座標為近似值。
window.ITINERARY = {
  "title": "斯德哥爾摩秋日旅行｜瑞典味與 Fika",
  "country": "SE",
  "start_date": "2027-09-12",
  "length_days": 9,
  "rates_to_twd": { "SEK": 3.109, "TWD": 1 },
  "rates_date": "2026-12-17",
  "days": [
    {
      "day": 1,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "抵達後把時間留給入境、領行李與休息。若延誤或下雨，可略過公園散步。",
      "items": [
        { "start": "13:45", "end": "15:25", "kind": "transit", "name": "阿聯酋航空經杜拜抵達斯德哥爾摩阿蘭達機場", "lat": 59.6498, "lng": 17.9339, "cost": 0, "currency": "SEK", "walk_km": 0.7, "note": "https://www.google.com/maps/search/?api=1&query=Stockholm%20Arlanda%20Airport%20Terminal%205%20Stockholm 13:45 為你提供的 9/12 抵達時間，已購機票未計入此地面預算。留時間入境及領行李。回程依你提供的 9/20 15:35 自斯德哥爾摩起飛，經杜拜回台北，以電子機票上的當地時間為準。", "wikivoyage": "Stockholm" },
        { "start": "15:35", "end": "16:00", "kind": "transit", "name": "Arlanda Express：阿蘭達機場 → 斯德哥爾摩中央車站", "lat": 59.3306, "lng": 18.0578, "cost": 349, "currency": "SEK", "walk_km": 0.6, "note": "https://www.google.com/maps/search/?api=1&query=Stockholm%20Centralstation%20Stockholm 15:35 為估排，車程約 18 分鐘。領完行李再挑當日班次，票價用成人彈性單程估算。進城後先到 Kungsbron 1 的飯店放行李。" },
        { "start": "16:45", "end": "17:50", "kind": "food", "name": "Vete-Katten Kungsgatan：公主蛋糕和咖啡", "lat": 59.3335, "lng": 18.0603, "cost": 125, "currency": "SEK", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=Vete-Katten%20Kungsgatan%2055%20Stockholm 週日例行到 19:00。咖啡配公主蛋糕或肉桂捲，作為抵達後的下午點心，留肚子吃下站熱晚餐。" },
        { "start": "18:05", "end": "18:25", "kind": "sight", "name": "Kungsträdgården：國王花園散步", "lat": 59.3307, "lng": 18.0719, "cost": 0, "currency": "SEK", "walk_km": 0.9, "note": "https://www.google.com/maps/search/?api=1&query=Kungstr%C3%A4dg%C3%A5rden%20Stockholm 看市中心樹蔭和廣場，走累可直接去餐廳。若班機延誤先省略這段。" },
        { "start": "18:45", "end": "19:55", "kind": "food", "name": "Restaurang Prinsen：Wallenbergare 小牛肉排晚餐", "lat": 59.3338, "lng": 18.0746, "cost": 430, "currency": "SEK", "walk_km": 1.4, "note": "https://www.google.com/maps/search/?api=1&query=Restaurang%20Prinsen%20M%C3%A4ster%20Samuelsgatan%204%20Stockholm 1897 年開業的老餐館。首選經典小牛絞肉排 Wallenbergare，配馬鈴薯泥和奶油豌豆。週日例行 13:00–22:30，訂位可選有彈性的時段。若航班延誤，飯店 Comfort Deli 可當鹹食備案。" }
      ]
    },
    {
      "day": 2,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "老城石板路雨後較滑。若下雨，可以縮短兩段戶外散步，把時間留給午餐與 Fika。",
      "items": [
        { "start": "10:05", "end": "11:55", "kind": "sight", "name": "Kungliga slottet：王宮內部與老城水岸", "lat": 59.3268, "lng": 18.0717, "cost": 240, "currency": "SEK", "walk_km": 2.5, "note": "https://www.google.com/maps/search/?api=1&query=Kungliga%20slottet%20Royal%20Palace%20Stockholm 視體力先從中央車站經騎士島西岸，停在長椅看市政廳，再過橋到王宮。9/13 王宮公布 10:00–17:00，優先看開放的皇家套房。王室活動可能影響部分展間，出發前核對。" },
        { "start": "12:20", "end": "13:15", "kind": "food", "name": "Restaurang Tradition：瑞典豬肉馬鈴薯餃午餐", "lat": 59.327, "lng": 18.0733, "cost": 290, "currency": "SEK", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=Restaurang%20Tradition%20%C3%96sterl%C3%A5nggatan%201%20Stockholm 正餐點 Småland 風格的 kroppkakor，馬鈴薯糰包豬肉，配焦化奶油。這是店家過往午餐的經典菜，請看當週菜單。週一午餐通常 11:30–14:30。" },
        { "start": "13:55", "end": "15:00", "kind": "food", "name": "Grillska Huset：老城廣場旁的 Fika", "lat": 59.3249, "lng": 18.0707, "cost": 105, "currency": "SEK", "walk_km": 1.4, "note": "https://www.google.com/maps/search/?api=1&query=Grillska%20Huset%20Stortorget%203%20Stockholm 在 Stortorget 旁坐下休息，咖啡配店內的肉桂捲或當日糕點。喝完回飯店歇一會兒，或在老城自由散步。" },
        { "start": "17:30", "end": "18:40", "kind": "food", "name": "Blå Dörren：瑞典家常牛肉晚餐", "lat": 59.3197, "lng": 18.0703, "cost": 350, "currency": "SEK", "walk_km": 1.6, "note": "https://www.google.com/maps/search/?api=1&query=Bl%C3%A5%20D%C3%B6rren%20S%C3%B6dermalmstorg%206%20Stockholm Slussen 的瑞典家常餐館，可看當季菜單選 Biff Rydberg 牛肉丁配馬鈴薯，或 Skomakarlåda 牛肉配馬鈴薯泥。週一例行營業，可電話訂位。" },
        { "start": "19:00", "end": "19:25", "kind": "transit", "name": "SL 地鐵：Slussen → T-Centralen", "lat": 59.332, "lng": 18.0602, "cost": 43, "currency": "SEK", "walk_km": 0.9, "note": "https://www.google.com/maps/search/?api=1&query=T-Centralen%20Stockholm 晚餐後從 Slussen 搭地鐵回中央車站，步行含回飯店。" }
      ]
    },
    {
      "day": 3,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "動物園島水岸可能有陣雨與風。下雨時可留在瓦薩博物館或 Rosendal 溫室咖啡廳。",
      "items": [
        { "start": "10:05", "end": "10:35", "kind": "transit", "name": "SL 7 號電車：T-Centralen → Nordiska museet/Vasamuseet", "lat": 59.3297, "lng": 18.0919, "cost": 43, "currency": "SEK", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=Nordiska%20museet%20Vasamuseet%20tram%20stop%20Stockholm 依 SL 當日班次估排，票價參考現行成人單程票。下車後從北歐博物館旁走到瓦薩博物館。" },
        { "start": "10:55", "end": "12:20", "kind": "sight", "name": "Vasamuseet：瓦薩號博物館", "lat": 59.328, "lng": 18.0914, "cost": 240, "currency": "SEK", "walk_km": 0.8, "note": "https://www.google.com/maps/search/?api=1&query=Vasamuseet%20Stockholm 慢慢看保存下來的 17 世紀戰艦。館方 2027 年 9 月成人票 240 SEK，週二常態 10:00–17:00，可現場刷卡。", "wikivoyage": "Stockholm/Djurgården" },
        { "start": "12:45", "end": "13:40", "kind": "food", "name": "Blå Porten：庭院裡的瑞典家常料理", "lat": 59.3247, "lng": 18.0966, "cost": 230, "currency": "SEK", "walk_km": 0.6, "note": "https://www.google.com/maps/search/?api=1&query=Bl%C3%A5%20Porten%20Djurg%C3%A5rdsv%C3%A4gen%2064%20Stockholm 正餐選當日鹹食，例如魚料理、肉類主菜或配馬鈴薯的瑞典家常菜。天氣好可坐庭院，小團體通常可直接入座。" },
        { "start": "14:15", "end": "15:45", "kind": "food", "name": "Rosendals Trädgård：蘋果園 Fika 與運河短步道", "lat": 59.3261, "lng": 18.1155, "cost": 125, "currency": "SEK", "walk_km": 2.5, "note": "https://www.google.com/maps/search/?api=1&query=Rosendals%20Tr%C3%A4dg%C3%A5rd%20Garden%20Caf%C3%A9%20Stockholm 14:15 先點咖啡與木烤爐麵包坊的點心，天晴可到蘋果樹下坐著，雨天在溫室休息。咖啡廳現行營業到 15:00，行前再確認。Fika 後視天氣與體力沿運河走一小段，遇長椅可坐，15:45 前結束。" },
        { "start": "16:30", "end": "17:05", "kind": "transit", "name": "SL 7 號電車：動物園島 → T-Centralen", "lat": 59.332, "lng": 18.0602, "cost": 43, "currency": "SEK", "walk_km": 1.2, "note": "https://www.google.com/maps/search/?api=1&query=T-Centralen%20Sp%C3%A5rv%C3%A4g%20City%20Stockholm 步行往 Bellmansro 站搭車，依當日路線與班次調整。步行含回飯店。" },
        { "start": "17:40", "end": "18:50", "kind": "food", "name": "Bistro Bestick City：瑞典餐館的鹹食晚餐", "lat": 59.3322, "lng": 18.0577, "cost": 370, "currency": "SEK", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=Bistro%20Bestick%20City%20Bryggargatan%208%20Stockholm 返抵中央車站後在附近用餐。依當季晚餐菜單選慢燉肉或當日鹹主菜，可先訂位。" }
      ]
    },
    {
      "day": 4,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "Monteliusvägen 有短坡，雨天可縮短戶外路段，或以 Slussen 水岸旁的 Fotografiska 室內展替換步道，再到 Drop Coffee 休息。",
      "items": [
        { "start": "10:05", "end": "10:30", "kind": "transit", "name": "SL 地鐵紅線：T-Centralen → Mariatorget", "lat": 59.3169, "lng": 18.063, "cost": 43, "currency": "SEK", "walk_km": 0.6, "note": "https://www.google.com/maps/search/?api=1&query=Mariatorget%20tunnelbana%20Stockholm 慢慢出門，搭紅線到南島，依 SL 當日班次調整。" },
        { "start": "12:00", "end": "13:00", "kind": "food", "name": "Drop Coffee：南島烘豆店的手沖 Fika", "lat": 59.3171, "lng": 18.063, "cost": 120, "currency": "SEK", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=Drop%20Coffee%20Wollmar%20Yxkullsgatan%2010%20Stockholm 點一杯店家自烘的手沖或義式咖啡，配小點。週三通常 08:00–18:00。" },
        { "start": "13:35", "end": "14:40", "kind": "food", "name": "Meatballs for the People：瑞典肉丸午餐", "lat": 59.3123, "lng": 18.0832, "cost": 330, "currency": "SEK", "walk_km": 1.4, "note": "https://www.google.com/maps/search/?api=1&query=Meatballs%20for%20the%20People%20Nytorgsgatan%2030%20Stockholm 點經典肉丸、馬鈴薯泥、越橘果醬與醃黃瓜。店面不大，可先查午餐訂位。" },
        { "start": "18:35", "end": "19:15", "kind": "sight", "name": "Monteliusvägen：南島湖景步道與日落", "lat": 59.3195, "lng": 18.0616, "cost": 0, "currency": "SEK", "walk_km": 1.7, "note": "https://www.google.com/maps/search/?api=1&query=Monteliusv%C3%A4gen%20viewpoint%20Stockholm 步道約 500 公尺，可看梅拉倫湖、騎士島和市政廳。9/15 日落約 19:10。估計步行含午餐後往步道的路段，下午可在 Nytorget 一帶先坐著休息，傍晚再慢慢過去。步道有坡，雨後縮短路段。", "wikivoyage": "Stockholm/Södermalm" },
        { "start": "19:35", "end": "20:00", "kind": "transit", "name": "SL 地鐵：Mariatorget → T-Centralen", "lat": 59.3317, "lng": 18.0599, "cost": 43, "currency": "SEK", "walk_km": 0.8, "note": "https://www.google.com/maps/search/?api=1&query=T-Centralen%20Stockholm%20Central%20Stockholm 看完湖景後就近走到 Mariatorget 搭紅線回中央車站，依 SL 當日班次調整。步行含站內移動。" },
        { "start": "20:20", "end": "21:35", "kind": "food", "name": "Restaurang Knut Upplandsgatan：北瑞典野味晚餐", "lat": 59.3373, "lng": 18.0539, "cost": 450, "currency": "SEK", "walk_km": 1.2, "note": "https://www.google.com/maps/search/?api=1&query=Restaurang%20Knut%20Upplandsgatan%2017%20Stockholm 想換口味可點馴鹿腿或麋鹿絞肉排，都是店家菜單出現過的鹹主菜，按 9 月供應擇一。週三晚間營業，建議訂位。" }
      ]
    },
    {
      "day": 5,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "市政廳可能因公務或活動調整導覽。先查英語導覽，若取消可逛開放的庭院與湖畔。",
      "items": [
        { "start": "10:20", "end": "11:40", "kind": "sight", "name": "Stockholms stadshus：市政廳室內導覽", "lat": 59.3276, "lng": 18.0546, "cost": 150, "currency": "SEK", "walk_km": 1.3, "note": "https://www.google.com/maps/search/?api=1&query=Stockholm%20City%20Hall%20Hantverkargatan%201%20Stockholm 室內要跟導覽，先查 9/16 英語場，票通常提前一週開賣。可看藍廳及開放的金廳。塔樓 2027 年整修，未排登塔。步行含飯店到市政廳，可先在庭院休息。" },
        { "start": "12:20", "end": "13:30", "kind": "food", "name": "Operakällarens Bakficka：歌劇院旁的瑞典鹹食午餐", "lat": 59.3299, "lng": 18.0706, "cost": 320, "currency": "SEK", "walk_km": 1.1, "note": "https://www.google.com/maps/search/?api=1&query=Operak%C3%A4llarens%20Bakficka%20Jakobs%20torg%2014%20Stockholm 老式吧台小餐室，選當日瑞典鹹主菜或海鮮沙拉。週四通常 11:30 起營業，僅現場候位，無法訂位。" },
        { "start": "14:15", "end": "14:55", "kind": "transit", "name": "SL 地鐵綠線：Kungsträdgården 一帶步行至 T-Centralen → Odenplan", "lat": 59.3429, "lng": 18.0497, "cost": 43, "currency": "SEK", "walk_km": 1.3, "note": "https://www.google.com/maps/search/?api=1&query=Odenplan%20tunnelbana%20Stockholm 在午餐區慢慢走回 T-Centralen，再搭綠線去 Odenplan，依當日班次調整。" },
        { "start": "15:15", "end": "16:10", "kind": "food", "name": "Café Pascal Odenplan：自家烘豆與肉桂捲", "lat": 59.3436, "lng": 18.0509, "cost": 125, "currency": "SEK", "walk_km": 0.4, "note": "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Pascal%20Norrtullsgatan%204%20Stockholm 在這間斯德哥爾摩精品咖啡館點手沖配肉桂捲。留一小時坐著，喝完再往同區晚餐，兩站之間可先回旅館休息或在廣場坐一會。" },
        { "start": "17:30", "end": "18:40", "kind": "food", "name": "Tennstopet：瑞典老餐館的 Biff Rydberg", "lat": 59.342, "lng": 18.0468, "cost": 470, "currency": "SEK", "walk_km": 0.8, "note": "https://www.google.com/maps/search/?api=1&query=Tennstopet%20Dalagatan%2050%20Stockholm 可選牛肉丁與煎馬鈴薯的 Biff Rydberg，或小牛肝。週四例行營業，建議訂位並複查當季菜單。" },
        { "start": "19:00", "end": "19:25", "kind": "transit", "name": "SL 地鐵：Odenplan → T-Centralen", "lat": 59.332, "lng": 18.0602, "cost": 43, "currency": "SEK", "walk_km": 0.8, "note": "https://www.google.com/maps/search/?api=1&query=T-Centralen%20Stockholm 從 Odenplan 搭綠線回飯店。" }
      ]
    },
    {
      "day": 6,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "王后島宮先逛室內，花園視風雨散步。地鐵與巴士用 SL 當日班次。",
      "items": [
        { "start": "09:55", "end": "11:00", "kind": "transit", "name": "SL 地鐵與巴士：T-Centralen → Drottningholm", "lat": 59.3232, "lng": 17.8919, "cost": 43, "currency": "SEK", "walk_km": 0.8, "note": "https://www.google.com/maps/search/?api=1&query=Drottningholm%20bus%20stop%20Eker%C3%B6%20Stockholm 搭綠線到 Brommaplan，轉當日行經 Drottningholm 的巴士，例如 176 或 177。計畫用同一張 75 分鐘 SL 票。" },
        { "start": "11:15", "end": "12:55", "kind": "sight", "name": "Drottningholms slott：王后島宮與宮苑", "lat": 59.3218, "lng": 17.8863, "cost": 170, "currency": "SEK", "walk_km": 1.6, "note": "https://www.google.com/maps/search/?api=1&query=Drottningholm%20Palace%20Eker%C3%B6%20Stockholm 9/17 王室官網公布 10:00–17:00 開放。入內看 17 世紀王宮，看完室內後先休息，再走英式花園靠宮殿的一小段，看池塘、小橋和水面倒影。下雨就縮短戶外停留。門票依現行成人價格估算。" },
        { "start": "13:15", "end": "14:00", "kind": "food", "name": "Karamellan：王后島宮旁的鹹食午餐", "lat": 59.3221, "lng": 17.89, "cost": 235, "currency": "SEK", "walk_km": 0.6, "note": "https://www.google.com/maps/search/?api=1&query=Karamellan%20Drottningholm%20Stockholm 在宮苑旁的咖啡餐廳吃當日鹹食，例如熱湯、鹹三明治或熱主菜。2027 年 9 月時段需再看公告。" },
        { "start": "14:20", "end": "15:25", "kind": "transit", "name": "SL 巴士與地鐵：Drottningholm → Gamla stan", "lat": 59.3232, "lng": 18.0672, "cost": 43, "currency": "SEK", "walk_km": 0.8, "note": "https://www.google.com/maps/search/?api=1&query=Gamla%20stan%20tunnelbana%20Stockholm 回 Brommaplan 後搭綠線往 Gamla stan，依當日班次轉乘。" },
        { "start": "15:50", "end": "16:45", "kind": "food", "name": "Sundbergs Konditori：老城老牌糕餅舖 Fika", "lat": 59.3223, "lng": 18.0731, "cost": 125, "currency": "SEK", "walk_km": 0.4, "note": "https://www.google.com/maps/search/?api=1&query=Sundbergs%20Konditori%20J%C3%A4rntorget%2083%20Stockholm 在 Järntorget 旁的老牌咖啡店坐一會兒，咖啡配肉桂捲或當日糕點。" },
        { "start": "17:30", "end": "18:45", "kind": "food", "name": "Den Gyldene Freden：1722 年老餐館的瑞典晚餐", "lat": 59.3228, "lng": 18.0743, "cost": 450, "currency": "SEK", "walk_km": 1.8, "note": "https://www.google.com/maps/search/?api=1&query=Den%20Gyldene%20Freden%20%C3%96sterl%C3%A5nggatan%2051%20Stockholm 預約老城歷史餐館的桌位，從當季菜單選瑞典肉類鹹主菜，可問有沒有野味或慢燉肉。週五例行營業。步行含回中央車站附近飯店。" }
      ]
    },
    {
      "day": 7,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "Skansen 多為戶外與坡道。走一兩個區域就坐下休息，遇風雨改走開放屋內，渡輪受影響可搭電車回市區。",
      "items": [
        { "start": "10:05", "end": "10:35", "kind": "transit", "name": "SL 7 號電車：T-Centralen → Skansen", "lat": 59.3249, "lng": 18.1001, "cost": 43, "currency": "SEK", "walk_km": 0.6, "note": "https://www.google.com/maps/search/?api=1&query=Skansen%20tram%20stop%20Stockholm 依當日行車資訊從市區搭 7 號電車到 Skansen。" },
        { "start": "10:55", "end": "12:35", "kind": "sight", "name": "Skansen：入內參觀瑞典老農舍與工匠屋", "lat": 59.3258, "lng": 18.105, "cost": 270, "currency": "SEK", "walk_km": 1.8, "note": "https://www.google.com/maps/search/?api=1&query=Skansen%20open-air%20museum%20Stockholm 2027 年 9/18 園區公布 10:00–17:00。優先看當天開放的歷史民居與工匠作坊，走一段就坐下休息。門票依季節浮動，這裡先估。" },
        { "start": "13:00", "end": "13:55", "kind": "food", "name": "Arturs Kafé：Skansen 舊入口的鹹食午餐", "lat": 59.3244, "lng": 18.1004, "cost": 210, "currency": "SEK", "walk_km": 0.7, "note": "https://www.google.com/maps/search/?api=1&query=Arturs%20Kaf%C3%A9%20Hazeliusporten%201%20Stockholm 在歷史入口建築吃當日熱主菜或鹹湯。店家週六通常 09:00–17:00。離園後直接用餐，接著再去另一間咖啡廳喝下午咖啡。" },
        { "start": "14:25", "end": "15:20", "kind": "food", "name": "Flickorna Helin Skånska Gruvan：1897 年展館的 Fika", "lat": 59.3263, "lng": 18.109, "cost": 130, "currency": "SEK", "walk_km": 1, "note": "https://www.google.com/maps/search/?api=1&query=Flickorna%20Helin%20Sk%C3%A5nska%20Gruvan%20Rosendalsv%C3%A4gen%2014%20Stockholm 在保存下來的博覽會展館吃自家糕點配咖啡。週六午後例行營業，天氣允許可坐面向運河的一側。" },
        { "start": "16:00", "end": "16:45", "kind": "transit", "name": "SL 82 號渡輪：Allmänna gränd → Slussen", "lat": 59.3207, "lng": 18.0747, "cost": 43, "currency": "SEK", "walk_km": 1.2, "note": "https://www.google.com/maps/search/?api=1&query=R%C3%A4ntm%C3%A4startrappan%20Slussen%20ferry%20Stockholm 走到 Allmänna gränd 搭動物園島渡輪，依當日班次。風浪影響時改搭 7 號電車轉地鐵。" },
        { "start": "17:25", "end": "18:45", "kind": "food", "name": "Pelikan：瑞典鹹豬肘與根菜泥", "lat": 59.3098, "lng": 18.0796, "cost": 430, "currency": "SEK", "walk_km": 1.6, "note": "https://www.google.com/maps/search/?api=1&query=Pelikan%20Blekingegatan%2040%20Stockholm 在南島的老啤酒餐館點 fläsklägg med rotmos，鹹豬肘配根菜泥與芥末。週六晚餐建議先訂位。從 Slussen 可走一段後休息，也可用同一張仍有效的 SL 票轉往 Skanstull。" },
        { "start": "19:05", "end": "19:35", "kind": "transit", "name": "SL 地鐵：Skanstull → T-Centralen", "lat": 59.332, "lng": 18.0602, "cost": 43, "currency": "SEK", "walk_km": 0.9, "note": "https://www.google.com/maps/search/?api=1&query=T-Centralen%20Stockholm 晚餐後搭綠線回中央車站附近飯店。" }
      ]
    },
    {
      "day": 8,
      "base": "斯德哥爾摩中央車站",
      "stay": { "name": "Comfort Hotel Xpress Stockholm Central（站前住宿估價）", "lat": 59.3324, "lng": 18.0562, "cost": 1300, "currency": "SEK", "note": "https://www.google.com/maps/search/?api=1&query=Comfort%20Hotel%20Xpress%20Stockholm%20Central%20Stockholm 9/12～9/20 同一間飯店估排八晚。1300 SEK 為每晚房費估價，早餐未含，可在飯店 Comfort Deli 買鹹三明治等早餐。" },
      "weather_risk": "室內宅邸、Fika 和兩頓鹹食之間留有空檔。晚餐現場候位，排太久可先回飯店休息。",
      "items": [
        { "start": "11:05", "end": "12:15", "kind": "sight", "name": "Hallwylska museet：哈爾維爾宅邸內部", "lat": 59.3333, "lng": 18.0758, "cost": 200, "currency": "SEK", "walk_km": 1.5, "note": "https://www.google.com/maps/search/?api=1&query=Hallwyl%20Museum%20Hamngatan%204%20Stockholm 看保留完好的世紀之交私人宅邸、沙龍和日常廚房。週日通常 11:00–17:00，優先看英文導覽與開放房間，預算按含導覽成人票。" },
        { "start": "12:45", "end": "14:00", "kind": "food", "name": "Sturehof：瑞典鹹食與海鮮午餐", "lat": 59.3358, "lng": 18.0734, "cost": 390, "currency": "SEK", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=Sturehof%20Stureplan%202%20Stockholm 老牌瑞典小酒館，午餐可選瑞典醃鯡魚組合、煎魚或當日鹹主菜。週日營業，建議先查菜單與訂位。" },
        { "start": "14:35", "end": "15:30", "kind": "food", "name": "Café Saturnus：大肉桂捲與咖啡", "lat": 59.3394, "lng": 18.0738, "cost": 135, "currency": "SEK", "walk_km": 0.7, "note": "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Saturnus%20Eriksbergsgatan%206%20Stockholm 週日通常 09:00–19:00，午餐後才享用招牌大肉桂捲，可以分著吃。咖啡喝完還有空檔，回飯店或途中坐一會，避免一口氣走到老城。" },
        { "start": "17:30", "end": "18:45", "kind": "food", "name": "Stockholms Gästabud：慢燉豬頰或煙燻瑞典香腸", "lat": 59.3269, "lng": 18.0732, "cost": 350, "currency": "SEK", "walk_km": 2.1, "note": "https://www.google.com/maps/search/?api=1&query=Stockholms%20G%C3%A4stabud%20%C3%96sterl%C3%A5nggatan%207%20Stockholm 週日正餐選慢燉豬頰或 Lammhults isterband 煙燻香腸。店家每天通常 12:00–22:00，只收現場候位。步行估算含分段回飯店，也可自費搭地鐵。" }
      ]
    },
    {
      "day": 9,
      "base": "斯德哥爾摩中央車站",
      "weather_risk": "回程班機時間優先。出發前查機場快線、航廈與託運截止，排隊較長就縮短或略過用餐。",
      "items": [
        { "start": "09:45", "end": "10:35", "kind": "food", "name": "Fabrique Stockholm Central：回程前的最後一杯 Fika", "lat": 59.3305, "lng": 18.0583, "cost": 110, "currency": "SEK", "walk_km": 0.6, "note": "https://www.google.com/maps/search/?api=1&query=Fabrique%20Stockholms%20Centralstation%20Stockholm 退房後帶行李步行去中央車站。喝杯咖啡、配小豆蔻捲，可順手帶一份鹹三明治當備用午餐。" },
        { "start": "11:25", "end": "12:05", "kind": "transit", "name": "Arlanda Express：中央車站 → 阿蘭達機場第 5 航廈", "lat": 59.6498, "lng": 17.9339, "cost": 349, "currency": "SEK", "walk_km": 0.9, "note": "https://www.google.com/maps/search/?api=1&query=Stockholm%20Arlanda%20Airport%20Terminal%205%20Stockholm 列出含站內步行的時間窗，約 18 分鐘車程。目標 12:05 到航廈，距已購 15:35 阿聯酋航空經杜拜返台班機約 3 小時 30 分。先報到、託運、安檢及確認登機門；回程機票已購，未計入地面支出。" },
        { "start": "13:20", "end": "14:00", "kind": "food", "name": "阿蘭達第 5 航廈 Sibylla：瑞典鹹食午餐", "lat": 59.6496, "lng": 17.9345, "cost": 150, "currency": "SEK", "walk_km": 1, "note": "https://www.google.com/maps/search/?api=1&query=Sibylla%20Arlanda%20Airport%20Terminal%205%20Marketplace%20Stockholm 安檢及登機門確認後，若時間足夠，可在 Marketplace 點瑞典扁麵包熱狗卷 tunnbrödsrulle 或熱狗配馬鈴薯泥。15:35 起飛，實際登機截止以票券及機場公告為準。" }
      ]
    }
  ]
};
