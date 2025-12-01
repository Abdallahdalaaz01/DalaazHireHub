import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(4, 'Too Short!').required('Required'),
});

export default function Login({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={values => {
          // For testing, allow any login
          Alert.alert('Success', `Logged in as ${values.email}`);
          navigation.navigate('Landing');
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

            <TextInput
              placeholder="Password"
              style={styles.input}
              secureTextEntry
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              value={values.password}
            />
            {errors.password && touched.password ? <Text style={styles.error}>{errors.password}</Text> : null}

            <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgot}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.link}>Don’t have an account? Register</Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding: 25, justifyContent:'center' },
  title: { fontSize: 26, fontWeight: 'bold', color:'#2D9CDB', textAlign:'center', marginBottom:30 },
  input: { borderWidth:1, borderColor:'#ccc', borderRadius:12, padding:12, marginBottom:10 },
  error: { color: 'red', marginBottom: 10 },
  forgot: { textAlign:'right', color:'#2D9CDB', marginBottom:20 },
  button: { backgroundColor:'#2D9CDB', padding:15, borderRadius:25, alignItems:'center', marginBottom:10 },
  buttonText: { color:'#fff', fontWeight:'bold', fontSize:16 },
  link: { textAlign:'center', color:'#2D9CDB', marginTop:10 },
});
