<template>
  <div>
    <div class="navbar">
      <div class="navbar-content">
        <h1>💳 Digital Wallet IBK</h1>
        <nav>
          <router-link to="/login">Login</router-link>
          <router-link to="/register">Cadastrar</router-link>
        </nav>
      </div>
    </div>

    <div class="container">
      <div class="card">
        <h2>📋 Contas Disponíveis para Testes</h2>
        <p style="color: #6b7280; margin-bottom: 24px">
          Lista de todas as contas ativas no sistema para facilitar os testes de transferências.
        </p>

        <div v-if="loading" class="loading">Carregando...</div>

        <div v-else-if="error" class="alert alert-error">{{ error }}</div>

        <div v-else-if="accounts.length === 0" class="alert alert-info">
          Nenhuma conta disponível no momento.
        </div>

        <div v-else class="accounts-table">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Agência</th>
                <th>Conta</th>
                <th>Saldo</th>
                <th>Tipo</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in accounts" :key="item.account.account_number">
                <td>{{ item.user.name }}</td>
                <td>{{ item.user.email }}</td>
                <td>{{ item.account.agency }}</td>
                <td>{{ item.account.account }}-{{ item.account.account_digit }}</td>
                <td>{{ formatCurrency(item.account.balance) }}</td>
                <td>
                  <span class="badge" :class="getBadgeClass(item.account.account_type)">
                    {{ getAccountTypeLabel(item.account.account_type) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb">
          <p style="color: #6b7280; font-size: 14px; margin-bottom: 12px">
            <strong>Total de contas:</strong> {{ total }}
          </p>
          <router-link to="/login" class="btn btn-primary">Fazer Login</router-link>
          <router-link to="/register" class="btn btn-secondary" style="margin-left: 12px">Criar Conta</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const loading = ref(true)
const error = ref('')
const accounts = ref([])
const total = ref(0)

const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}

const getAccountTypeLabel = (type) => {
  const types = {
    'checking': 'Corrente',
    'savings': 'Poupança',
    'digital_wallet': 'Carteira Digital'
  }
  return types[type] || type
}

const getBadgeClass = (type) => {
  const classes = {
    'checking': 'badge-primary',
    'savings': 'badge-success',
    'digital_wallet': 'badge-info'
  }
  return classes[type] || 'badge-default'
}

const loadAccounts = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await api.getAccounts()
    const data = response.data.data
    accounts.value = data.accounts
    total.value = data.total
  } catch (err) {
    error.value = err.response?.data?.data?.error || 'Erro ao carregar contas'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadAccounts()
})
</script>

<style scoped>
.accounts-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
}

thead {
  background-color: #f9fafb;
}

th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #374151;
  border-bottom: 2px solid #e5e7eb;
}

td {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

tbody tr:hover {
  background-color: #f9fafb;
}

.badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.badge-primary {
  background-color: #dbeafe;
  color: #1e40af;
}

.badge-success {
  background-color: #d1fae5;
  color: #065f46;
}

.badge-info {
  background-color: #e0e7ff;
  color: #3730a3;
}

.badge-default {
  background-color: #f3f4f6;
  color: #4b5563;
}

@media (max-width: 768px) {
  table {
    font-size: 14px;
  }

  th, td {
    padding: 8px;
  }
}
</style>
