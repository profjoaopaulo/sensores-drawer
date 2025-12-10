import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Platform } from 'react-native';
import { Pedometer } from 'expo-sensors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function App() {
    // Estado que armazena a disponibilidade do sensor (nem todos os dispositivos têm)
    const [isPedometerAvailable, setIsPedometerAvailable] = useState('checking');

    // Passos contados desde que o app começou a rodar (Listener)
    const [currentStepCount, setCurrentStepCount] = useState(0);

    // Passos totais contados hoje (Query)
    const [todayStepCount, setTodayStepCount] = useState(0);

    const [subscription, setSubscription] = useState(null);

    // Checa a disponibilidade e Inicia o Listener
    const _subscribe = async () => {
        // Checa se o sensor está disponível
        const available = await Pedometer.isAvailableAsync();
        setIsPedometerAvailable(String(available));

        if (!available) {
            Alert.alert(
                'Sensor Indisponível',
                'Seu dispositivo não suporta a contagem de passos (Pedometer).'
            );
            return;
        }

        // Inicia a leitura em tempo real (Listener)
        const sub = Pedometer.watchStepCount(result => {
            // result.steps é o número de passos desde que o listener foi iniciado
            setCurrentStepCount(result.steps);
        });
        setSubscription(sub);

        // Consulta os passos totais de hoje
        _getTodaySteps();
    };

    // Consulta os passos totais de hoje (Função de Query)
    const _getTodaySteps = async () => {
        const end = new Date();
        // Início é 00:00:00 de hoje
        const start = new Date();
        start.setHours(0, 0, 0, 0);

        try {
            const result = await Pedometer.getStepCountAsync(start, end);
            if (result.steps !== undefined) {
                setTodayStepCount(result.steps);
            }
        } catch (error) {
            console.error("Erro ao obter passos de hoje:", error);
        }
    };

    // Gerencia o Ciclo de Vida do Componente
    useEffect(() => {
        _subscribe();
        // Limpa o listener ao desmontar o componente
        return () => {
            subscription && subscription.remove();
        };
    }, []);

    const _toggle = () => {
        if (subscription) {
            subscription.remove();
            setSubscription(null);
        } else {
            _subscribe();
        }
    };

    const statusColor = isPedometerAvailable === 'true' ? '#4CAF50' : '#FF9800';

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Meu Contador de Passos</Text>

            {/* Cartão de Disponibilidade */}
            <View style={[styles.statusCard, { borderColor: statusColor }]}>
                <Text style={styles.statusLabel}>Sensor de Passos: </Text>
                <Text style={[styles.statusValue, { color: statusColor }]}>
                    {isPedometerAvailable === 'true' ? 'ATIVO' : 'INDISPONÍVEL'}
                </Text>
            </View>

            {/* Grid de Passos */}
            <View style={styles.grid}>
                {/* Cartão de Passos Acumulados Hoje */}
                <View style={styles.stepCard}>
                    <MaterialCommunityIcons name="foot-print" size={50} color="#2196F3" />
                    <Text style={styles.stepCount}>{todayStepCount.toLocaleString()}</Text>
                    <Text style={styles.stepLabel}>Passos de Hoje</Text>
                </View>

                {/* Cartão de Passos em Tempo Real */}
                <View style={styles.stepCard}>
                    <MaterialCommunityIcons name="walk" size={50} color="#FF5722" />
                    <Text style={styles.stepCount}>{currentStepCount.toLocaleString()}</Text>
                    <Text style={styles.stepLabel}>Passos Agora (Sessão)</Text>
                </View>
            </View>

            {/* Objetivo (Exemplo) */}
            <View style={styles.goalBar}>
                <Text style={styles.goalText}>Meta: 10.000 passos</Text>
                <View style={[styles.progress, { width: `${Math.min((todayStepCount / 10000) * 100, 100)}%` }]} />
            </View>


            <TouchableOpacity
                onPress={_toggle}
                style={[styles.button, { backgroundColor: subscription ? '#F44336' : '#2196F3' }]}
                disabled={isPedometerAvailable !== 'true'}
            >
                <Text style={styles.buttonText}>
                    {subscription ? 'Pausar Leitura' : 'Reiniciar Leitura'}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 30,
    },
    statusCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 40,
        padding: 10,
        borderWidth: 2,
        borderRadius: 10,
    },
    statusLabel: {
        fontSize: 16,
        color: '#666',
        fontWeight: '600',
    },
    statusValue: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    grid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 40,
    },
    stepCard: {
        width: '48%',
        backgroundColor: '#f9f9f9',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    stepCount: {
        fontSize: 40,
        fontWeight: 'bold',
        marginTop: 10,
        color: '#333',
    },
    stepLabel: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
        textAlign: 'center',
    },
    goalBar: {
        width: '100%',
        height: 15,
        backgroundColor: '#eee',
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 40,
        position: 'relative',
    },
    progress: {
        height: '100%',
        backgroundColor: '#4CAF50',
        position: 'absolute',
        borderRadius: 8,
    },
    goalText: {
        position: 'absolute',
        alignSelf: 'center',
        top: 20,
        fontSize: 12,
        color: '#333',
    },
    button: {
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
