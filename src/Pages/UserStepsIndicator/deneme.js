const StepTwo = ({ onNext }) => {
    const [gender, setGender] = useState('');
    const [isModalVisible, setIsModalVisible] = useState(false);

    // Modal'ı açma
    const handleOpenModal = () => {
        setIsModalVisible(true);
    };

    //  Modal'ı kapama
    const handleCloseModal = () => {
        setIsModalVisible(false);
    };

    // Cinsiyet seçimi
    // const handleSelectGender = (selectedGender) => {
    //     setGender(selectedGender);
    //     handleCloseModal(); // Seçim yapıldığında modal'ı kapat
    // };

    const handleSelectGender = (status) => {
        setGender(status);
        handleCloseModal(); // Seçim yapıldığında modal'ı kapat
    };


    return (
        <View style={styles.container}>

            <View style={{ alignItems: 'center' }}>
                <Text
                    style={{
                        fontSize: 21,
                        fontWeight: 'bold',
                    }}>
                    Cinsiyetinizi Seçiniz
                </Text>

                <Text style={{
                    marginVertical: 24,
                    fontSize: 17,
                    textAlign: 'center' //text alt satira gecse bile ortalanir 
                }}>
                    Fal ve Burc yorumlamamiz icin buna ihtiyacimiz var
                </Text>
            </View>
            {/* <Text>Cinsiyetinizi seçiniz:</Text> */}

            {/* Seçilen cinsiyeti göster */}
            {/* <Text style={styles.selectedGender}>{gender ? `Seçilen: ${gender}` : 'Henüz seçilmedi'}</Text> */}

            {/* Cinsiyet seçme butonunun metnini güncelle */}
            <Button
                // title={gender ? `Seçilen: ${gender}` : "Cinsiyet Seç"}
                title={gender ? `${gender}` : "Cinsiyet Seç"}
                onPress={handleOpenModal}
            />

            {/* Modal */}
            <Modal isVisible={isModalVisible} onBackdropPress={handleCloseModal} style={styles.modal}>
                <View style={styles.modalContent}>
                    <TouchableOpacity onPress={() => handleSelectGender('Erkek')} style={styles.optionButton}>
                        <Text>Erkek</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleSelectGender('Kadın')} style={styles.optionButton}>
                        <Text>Kadın</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleSelectGender('Diğer')} style={styles.optionButton}>
                        <Text>Diğer</Text>
                    </TouchableOpacity>
                </View>
            </Modal>

            {/* "İleri" butonu sadece cinsiyet seçildiğinde aktif olur */}
            {/* <Button title="İleri" onPress={() => onNext({ gender })} disabled={!gender} /> */}

            <View style={{ marginTop: 11 }}>

                <TouchableOpacity
                    onPress={() => onNext({ gender })}
                    disabled={!gender.trim()}

                    style={[
                        {
                            alignItems: 'center',
                            backgroundColor: 'rgba(243,159,26,255)',
                            marginTop: 18,
                            borderRadius: 10,
                            borderTopWidth: 1,
                            borderLeftWidth: 1,
                            borderBottomWidth: 4, // alt kenar daha kalın
                            borderRightWidth: 4,
                            padding: 8
                        },
                        !gender.trim() && {
                            backgroundColor: 'rgba(200,200,200,255)', // Disabled durumunda farklı renk
                            opacity: 0.6, // Opaklık azaltıldı
                            borderBottomWidth: 2, // Alt kenar daha ince
                            borderRightWidth: 2, // Sağ kenar daha ince
                        }
                    ]}
                >

                    <Text style={{
                        fontSize: 20,
                        color: !gender.trim() ? '#A5A5A5' : '#000', // Disabled ise yazı rengi gri olur
                    }}>
                        İleri
                    </Text>

                    {/* <Text style={{
                    fontSize : 20
                }}>
                    
                    İleri
                    </Text> */}
                </TouchableOpacity>
            </View>
        </View>
    );
};