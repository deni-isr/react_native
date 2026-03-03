import React, { useState } from 'react';
import { View, Image, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useForm, Controller } from 'react-hook-form';
import { Button, Input, Text } from '@rneui/themed';

type UploadFormData = {
  title: string;
  description: string;
};

const Upload = () => {
  // state for storing the image chosen with ImagePicker
  const [image, setImage] = useState<ImagePicker.ImagePickerResult | null>(null);
  const [loading, setLoading] = useState(false);

  // TODO: Use React Hook Form
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UploadFormData>({
    defaultValues: {
      title: '',
      description: '',
    },
  });

  // This function is called when user wants to pick an image
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 0.6,
    });

    console.log(result);

    if (!result.canceled) {
      // TODO: Display the image in the <Image> component
      setImage(result);
    }
  };

  // doUpload function (логику отправки допишем в следующем шаге)
  const doUpload = async (inputs: UploadFormData) => {
    if (!image) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }
    setLoading(true);
    console.log('Uploading:', inputs, image.assets![0].uri);
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{
          uri: image?.assets?.[0]?.uri || 'https://via.placeholder.com/300?text=Choose+Media',
        }}
        style={styles.image}
      />

      <Button title="Select File" onPress={pickImage} containerStyle={styles.button} />

      <Controller
        control={control}
        rules={{ required: 'Title is required', minLength: { value: 3, message: 'Min length 3' } }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            placeholder="Title"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            errorMessage={errors.title?.message}
          />
        )}
        name="title"
      />

      <Controller
        control={control}
        rules={{ minLength: { value: 5, message: 'Min length 5' } }}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            placeholder="Description"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            errorMessage={errors.description?.message}
          />
        )}
        name="description"
      />

      <Button
        title="Upload"
        loading={loading}
        disabled={!image || !!errors.title}
        onPress={handleSubmit(doUpload)}
        containerStyle={styles.button}
      />

      <Button
        title="Reset Form"
        type="outline"
        onPress={() => {
          reset();
          setImage(null);
        }}
        containerStyle={styles.button}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  image: { width: '100%', height: 300, marginBottom: 20, borderRadius: 10 },
  button: { marginVertical: 10 },
});

export default Upload;