<template>
  <div>
    <div class="navbar">
      <div class="navbar-content">
        <h1>💳 Digital Wallet IBK</h1>
        <nav>
          <router-link to="/dashboard">Início</router-link>
          <router-link to="/statement">Extrato</router-link>
          <router-link to="/profile">Perfil</router-link>
          <button @click="logout()" class="btn btn-danger" style="margin-left: 20px">Sair</button>
        </nav>
      </div>
    </div>

    <div class="container">
      <div class="card">
        <h2>📊 Extrato</h2>

        <div style="display: flex; gap: 16px; margin: 20px 0">
          <div class="form-group" style="flex: 1">
            <label>Data Inicial</label>
            <input v-model="filters.start_date" type="date" @change="loadStatement">
          </div>

          <div class="form-group" style="flex: 1">
            <label>Data Final</label>
            <input v-model="filters.end_date" type="date" @change="loadStatement">
          </div>
        </div>

        <div v-if="loading" class="loading">Carregando...</div>

        <div v-else-if="statement.length === 0" class="text-center" style="padding: 40px; color: #666">
          <p>Nenhuma transação encontrada no período</p>
        </div>

        <div v-else>
          <div v-for="day in statement" :key="day.date" style="margin-bottom: 32px">
            <h3>{{ formatDate(day.date) }}</h3>

            <div class="card" style="background: #f9fafb; margin-top: 12px">
              <div style="display: flex; justify-content: space-between; margin-bottom: 12px">
                <span><strong>Saldo Inicial:</strong> {{ formatCurrency(day.opening_balance) }}</span>
                <span><strong>Saldo Final:</strong> {{ formatCurrency(day.closing_balance) }}</span>
              </div>
              <div style="display: flex; gap: 24px; font-size: 14px">
                <span style="color: #10b981">↑ Créditos: {{ formatCurrency(day.total_credits) }}</span>
                <span style="color: #ef4444">↓ Débitos: {{ formatCurrency(day.total_debits) }}</span>
              </div>
            </div>

            <ul class="transaction-list">
              <li v-for="transaction in day.transactions" :key="transaction.id" class="transaction-item">
                <div>
                  <strong>{{ transaction.type || transaction.description }}</strong>
                  <p style="font-size: 14px; color: #666; margin-top: 4px">{{ transaction.description }}</p>
                  <small style="color: #999">{{ formatTime(transaction.time) }}</small>
                </div>
                <div :class="getTransactionClass(transaction)">
                  {{ getTransactionSign(transaction) }} {{ formatCurrency(Math.abs(transaction.amount)) }}
                </div>
              </li>
            </ul>
          </div>

          <div v-if="summary" class="card" style="background: #f0f9ff; border: 2px solid #3b82f6">
            <h3>Resumo do Período</h3>
            <div style="margin-top: 16px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px">
              <div>
                <p style="color: #666">Saldo Inicial</p>
                <p style="font-size: 24px; font-weight: bold">{{ formatCurrency(summary.opening_balance) }}</p>
              </div>
              <div>
                <p style="color: #666">Saldo Final</p>
                <p style="font-size: 24px; font-weight: bold">{{ formatCurrency(summary.closing_balance) }}</p>
              </div>
              <div>
                <p style="color: #10b981">Total Créditos</p>
                <p style="font-size: 20px; font-weight: bold; color: #10b981">{{ formatCurrency(summary.total_credits) }}</p>
              </div>
              <div>
                <p style="color: #ef4444">Total Débitos</p>
                <p style="font-size: 20px; font-weight: bold; color: #ef4444">{{ formatCurrency(summary.total_debits) }}</p>
              </div>
            </div>
            <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #ddd">
              <p style="color: #666">Variação</p>
              <p style="font-size: 28px; font-weight: bold" :style="{ color: summary.net_change >= 0 ? '#10b981' : '#ef4444' }">
                {{ summary.net_change >= 0 ? '+' : '' }} {{ formatCurrency(summary.net_change) }}
              </p>
            </div>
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
const statement = ref([])
const summary = ref(null)

const filters = ref({
  start_date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  end_date: new Date().toISOString().split('T')[0]
})

const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}

const formatDate = (date) => {
  try {
    // Verifica se já tem o horário
    const dateStr = date.includes('T') ? date : date + 'T00:00:00'
    const dateObj = new Date(dateStr)

    // Verifica se a data é válida
    if (isNaN(dateObj.getTime())) {
      return date // Retorna string original se inválida
    }

    return dateObj.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  } catch (error) {
    console.error('Erro ao formatar data:', date, error)
    return date
  }
}

const formatTime = (time) => {
  if (!time) return '-'
  return time // API já retorna no formato "HH:MM:SS"
}

const getTransactionClass = (transaction) => {
  // Transações positivas são créditos (verde), negativas são débitos (vermelho)
  return transaction.amount >= 0 ? 'transaction-credit' : 'transaction-debit'
}

const getTransactionSign = (transaction) => {
  return transaction.amount >= 0 ? '+' : '-'
}

const loadStatement = async () => {
  loading.value = true

  try {
    const response = await api.getStatement(filters.value)
    statement.value = response.data.data
    summary.value = response.data.summary
  } catch (error) {
    console.error('Erro ao carregar extrato:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadStatement()
})
</script>
