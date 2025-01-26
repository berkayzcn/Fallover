const decrementGoldBalance = async amount => {
  try {
    //Kullanıcının UID'sini al
    const currentUser = auth().currentUser;
    if (!currentUser) {
      console.log('Kullanıcı giriş yapmamış.');
      return;
    }
    const userId = currentUser.uid;

    //Firebase üzerinde "goldBalance" değerini azalt
    const userRef = database().ref(`/users/${userId}/goldBalance`);

    await userRef.transaction(currentBalance => {
      if (currentBalance === null || currentBalance < amount) {
        console.log('Yeterli altın bakiyesi yok veya değer bulunamadı.');
        return currentBalance; //Mevcut değeri döndür, işlem iptal edilir
      }
      return currentBalance - amount; //Yeni değeri döndür
    });

    console.log('25 Altin Eksildi.');
  } catch (error) {
    console.error('Altın bakiyesi güncellenirken hata oluştu:', error);
  }
};

const saveFalToFirebase = async falResult => {
  try {
    const currentUser = auth().currentUser;
    if (!currentUser) {
      console.log('Kullanıcı giriş yapmamış.');
      return;
    }

    const userId = currentUser.uid;
    const fallarRef = database().ref(`/users/${userId}/fallar`);

    // Yeni bir fal sonucu ekle
    const newFalRef = fallarRef.push(); // Yeni bir alan oluşturur
    await newFalRef.set({
      ...falResult, // API'den dönen sonuç
      isRead: false, // Varsayılan olarak okunmamış
      timestamp: database.ServerValue.TIMESTAMP, // Zaman damgası
    });

    console.log("Fal sonucu Firebase'e başarıyla kaydedildi.");
  } catch (error) {
    console.error("Fal sonucu Firebase'e kaydedilirken hata oluştu:", error);
  }
};

// const decrementGoldBalance = async (amount) => {
//   try {
//     // Kullanıcının UID'sini al
//     const currentUser = auth().currentUser;
//     if (!currentUser) {
//       console.log('Kullanıcı giriş yapmamış.');
//       return;
//     }
//     const userId = currentUser.uid;

//     // Firebase üzerinde "goldBalance" değerini azalt
//     const userRef = database().ref(`/users/${userId}/goldBalance`);

//     await userRef.transaction((currentBalance) => {
//       if (currentBalance === null || currentBalance < amount) {
//         console.log('Yeterli altın bakiyesi yok veya değer bulunamadı.');
//         return currentBalance; // Mevcut değeri döndür, işlem iptal edilir
//       }
//       return currentBalance - amount; // Yeni değeri döndür
//     });

//     console.log('25 Altin Eksildi.');
//   } catch (error) {
//     console.error('Altın bakiyesi güncellenirken hata oluştu:', error);
//   }
// };
