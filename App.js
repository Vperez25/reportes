import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import ReportCard from './components/ReportCard';

export default function App() {
  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.title}>Feed de Reportes</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Agregar</Text>
        </TouchableOpacity>
      </View>

     
      <ScrollView>
        <ReportCard
          user="Henry Adriano"
          location="Col. Centro, Puebla"
          time="hace 2 horas"
          description="Problema con el alumbrado público en la calle principal"
        />
        <ReportCard
          user="Vincent Perez"
          location="Zona Norte"
          time="hace 5 horas"
          description="Bache grande cerca de la parada del autobús"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#007bff',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
