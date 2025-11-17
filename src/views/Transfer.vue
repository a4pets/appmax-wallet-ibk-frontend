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
        <h2>🔄 Transferir</h2>

        <div v-if="success" class="alert alert-success">{{ success }}</div>
        <div v-if="error" class="alert alert-error">{{ error }}</div>

        <form @submit.prevent="handleTransfer">
          <div class="form-group">
            <label>Conta Destino</label>
            <input v-model="form.receiver_account_number" type="text" required placeholder="DW12345678">
          </div>

          <div class="form-group">
            <label>Valor (R$)</label>
            <MoneyInput v-model="form.amount" required placeholder="0,00" />
          </div>

          <div class="form-group">
            <label>Descrição (opcional)</label>
            <input v-model="form.description" type="text" placeholder="Ex: Pagamento jantar">
          </div>

          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Processando...' : 'Transferir' }}
          </button>
          <router-link to="/dashboard" class="btn btn-secondary" style="margin-left: 12px">Voltar</router-link>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import api from '../services/api'
import MoneyInput from '../components/MoneyInput.vue'

const router = useRouter()
const { logout } = useAuth()

const form = ref({
  receiver_account_number: '',
  amount: '',
  description: ''
})

const loading = ref(false)
const error = ref('')
const success = ref('')

const handleTransfer = async () => {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    await api.transfer(form.value)
    success.value = 'Transferência realizada com sucesso!'
    form.value = { receiver_account_number: '', amount: '', description: '' }

    setTimeout(() => {
      router.push('/dashboard')
    }, 1500)
  } catch (err) {
    error.value = err.response?.data?.data?.error || 'Erro ao realizar transferência'
  } finally {
    loading.value = false
  }
}
</script>
