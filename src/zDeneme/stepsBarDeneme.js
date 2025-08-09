import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

const StepOne = ({onNext}) => {
  const [name, setName] = useState('');

  return (
    <View>
      <Text>İsminizi giriniz:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Adınız"
      />
      <Button title="İleri" onPress={() => onNext({name})} />
    </View>
  );
};

const StepTwo = ({onNext}) => {
  const [gender, setGender] = useState('');

  return (
    <View>
      <Text>Cinsiyetinizi seçiniz:</Text>
      <TouchableOpacity
        onPress={() => setGender('Erkek')}
        style={styles.button}>
        <Text>Erkek</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setGender('Kadın')}
        style={styles.button}>
        <Text>Kadın</Text>
      </TouchableOpacity>
      <Button title="İleri" onPress={() => onNext({gender})} />
    </View>
  );
};

const StepThree = ({onNext}) => {
  const [birthdate, setBirthdate] = useState('');

  return (
    <View>
      <Text>Doğum tarihinizi giriniz:</Text>
      <TextInput
        style={styles.input}
        value={birthdate}
        onChangeText={setBirthdate}
        placeholder="GG/AA/YYYY"
      />
      <Button title="Tamamla" onPress={() => onNext({birthdate})} />
    </View>
  );
};

const ProgressBar = ({currentStep}) => {
  return (
    <View style={styles.progressBar}>
      {['1', '2', '3'].map((step, index) => (
        <View
          key={index}
          style={[
            styles.step,
            {backgroundColor: index < currentStep ? 'blue' : 'gray'},
          ]}>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}
    </View>
  );
};

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});

  const handleNext = data => {
    setFormData({...formData, ...data});
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    } else {
      console.log('Form Data:', formData);
      // Formu tamamlama işlemini burada yapabilirsiniz.
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.container}>
        <ProgressBar currentStep={currentStep} />
        {currentStep === 0 && <StepOne onNext={handleNext} />}
        {currentStep === 1 && <StepTwo onNext={handleNext} />}
        {currentStep === 2 && <StepThree onNext={handleNext} />}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    marginTop: 40,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginVertical: 10,
  },
  button: {
    backgroundColor: '#DDDDDD',
    padding: 10,
    marginVertical: 5,
    alignItems: 'center',
  },
  progressBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  step: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: {
    color: 'white',
  },
});

export default MultiStepForm;
