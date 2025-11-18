<template>
  <div>
    <div class="navbar">
      <div class="navbar-content">
        <h1>💳 Digital Wallet IBK</h1>
        <nav>
          <router-link to="/dashboard">Início</router-link>
          <router-link to="/statement">Extrato</router-link>
          <router-link to="/profile">Perfil</router-link>
          <button @click="handleLogout" class="btn btn-danger" style="margin-left: 20px">Sair</button>
        </nav>
      </div>
    </div>

    <div class="container">
      <div v-if="loading" class="loading">Carregando...</div>

      <div v-else>
        <div class="balance-card">
          <h3>Saldo Disponível</h3>
          <div class="balance-amount">{{ formatCurrency(balance) }}</div>
          <p>Agência: {{ agency }} | Conta: {{ account }}-{{ accountDigit }}</p>
        </div>

        <h3 style="margin-bottom: 16px">Operações Rápidas</h3>

        <div class="grid">
          <div class="action-card" @click="$router.push('/deposit')">
            <div class="action-icon">💵</div>
            <h4>Depositar</h4>
            <p>Adicionar dinheiro à carteira</p>
          </div>

          <div class="action-card" @click="$router.push('/withdraw')">
            <div class="action-icon">💸</div>
            <h4>Sacar</h4>
            <p>Retirar dinheiro da carteira</p>
          </div>

          <div class="action-card" @click="$router.push('/transfer')">
            <div class="action-icon">🔄</div>
            <h4>Transferir</h4>
            <p>Enviar dinheiro para outra conta</p>
          </div>
        </div>

        <div class="card" style="margin-top: 24px">
          <h3>Limites Diários</h3>
          <div style="margin-top: 16px">
            <p><strong>Usado:</strong> {{ formatCurrency(dailyUsed) }} / {{ formatCurrency(dailyLimit) }}</p>
            <p style="margin-top: 8px"><strong>Disponível:</strong> {{ formatCurrency(dailyAvailable) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuth } from '../composables/useAuth'
import api from '../services/api'

const { logout } = useAuth()

const loading = ref(true)
const balance = ref(0)
const agency = ref('')
const account = ref('')
const accountDigit = ref('')
const dailyLimit = ref(0)
const dailyUsed = ref(0)
const dailyAvailable = ref(0)

const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}

const loadBalance = async () => {
  try {
    const response = await api.getBalance()
    const data = response.data.data
    balance.value = data.balance
    agency.value = data.agency || 'N/A'
    account.value = data.account || 'N/A'
    accountDigit.value = data.account_digit || ''
    dailyLimit.value = data.daily_limit
    dailyUsed.value = data.daily_used
    dailyAvailable.value = data.daily_available
  } catch (error) {
    console.error('Erro ao carregar saldo:', error)
  } finally {
    loading.value = false
  }
}

const handleLogout = () => {
  logout()
}

onMounted(() => {
  loadBalance()
})
</script>
