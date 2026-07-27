import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
   container: {
       flex: 1,
       justifyContent: 'center',
       direction: 'rtl',
       alignItems: 'center',
       marginTop: '50px'
   },
   checkBoxContainer: {
       flexDirection: 'row-reverse',
   },
   checkbox: {
       border: 'none',
       backgroundColor: 'transparent',
       direction: 'rtl'
   },
   icon: {
    fontSize: '25px'
   },
   textInput: {
    height: 40,
    width: '100%',
    direction: 'rtl',
    textAlign: 'right'
  },
  errorInput: {
    border: '1px solid red',
    borderRadius: 5,
  },
  textError: {
    textAlign: 'right',
    fontSize: 12, 
    color: 'red',
    marginBottom: 10
  },
  mapContainer: {
    height: 200, marginTop: 20, width: '90%'
  },
  map : {
    flex: 1,
  },
  offlineMap: {
    alignItems: 'center',
    backgroundColor: '#EAF2F8',
    borderColor: '#90CAF9',
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    padding: 20,
  },
  offlineMapTitle: {
    color: '#0D47A1',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  offlineMapText: {
    color: '#37474F',
    lineHeight: 22,
    textAlign: 'center',
  }
});

export default styles;
