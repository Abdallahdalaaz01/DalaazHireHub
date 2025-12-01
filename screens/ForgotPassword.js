import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';

const ForgotSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
});

export default function ForgotPassword({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password</Text>
      <Formik
        initialValues={{ email:'' }}
        validationSchema={ForgotSchema}
        onSubmit={values => {
          Alert.alert('Success', `Password reset link sent to ${values.email}`);
          navigation.navigate('Login');
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput
              placeholder="Email"
              style={styles.input}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              value={values.email}
            />
            {errors.email && touched.email ? <Text style={styles.error}>{errors.email}</Text> : null}

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Send Reset Link</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Back to Login</Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:25, justifyContent:'center' },
  title: { fontSize:26, fontWeight:'bold', color:'#2D9CDB', textAlign:'center', marginBottom:20 },
  input: { borderWidth:1, borderColor:'#ccc', borderRadius:12, padding:12, marginBottom:10 },
  error: { color:'red', marginBottom:10 },
  button: { backgroundColor:'#2D9CDB', padding:15, borderRadius:25, alignItems:'center', marginBottom:10 },
  buttonText: { color:'#fff', fontWeight:'bold', fontSize:16 },
  link: { textAlign:'center', color:'#2D9CDB', marginTop:10 },
});
