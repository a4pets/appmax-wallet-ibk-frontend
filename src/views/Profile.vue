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
        <h2>👤 Meu Perfil</h2>

        <div v-if="loading" class="loading">Carregando...</div>

        <div v-else-if="user">
          <div class="profile-info">
            <div class="profile-avatar">
              <div class="avatar">{{ getInitials(user.name) }}</div>
            </div>

            <div class="profile-details">
              <div class="form-group">
                <label>Nome Completo</label>
                <input v-model="user.name" type="text" disabled>
              </div>

              <div class="form-group">
                <label>Email</label>
                <input v-model="user.email" type="email" disabled>
              </div>

              <div class="form-group">
                <label>Agência</label>
                <input v-model="agency" type="text" disabled>
              </div>

              <div class="form-group">
                <label>Conta</label>
                <input :value="`${account}-${accountDigit}`" type="text" disabled>
              </div>

              <div class="form-group">
                <label>Membro desde</label>
                <input :value="formatDate(user.created_at)" type="text" disabled>
              </div>
            </div>
          </div>

          <hr style="margin: 32px 0">

          <h3>🔐 Alterar Senha</h3>

          <form @submit.prevent="handleChangePassword" style="margin-top: 20px">
            <div class="form-group">
              <label>Senha Atual</label>
              <input v-model="passwordForm.current_password" type="password" placeholder="Digite sua senha atual" required>
            </div>

            <div class="form-group">
              <label>Nova Senha</label>
              <input v-model="passwordForm.new_password" type="password" placeholder="Digite a nova senha" required minlength="6">
            </div>

            <div class="form-group">
              <label>Confirmar Nova Senha</label>
              <input v-model="passwordForm.new_password_confirmation" type="password" placeholder="Confirme a nova senha" required>
            </div>

            <button type="submit" class="btn btn-primary" :disabled="changingPassword">
              {{ changingPassword ? 'Alterando...' : 'Alterar Senha' }}
            </button>
          </form>

          <div v-if="message" :class="['message', messageType]" style="margin-top: 20px">
            {{ message }}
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

const { user, logout } = useAuth()

const loading = ref(true)
const agency = ref('')
const account = ref('')
const accountDigit = ref('')
const changingPassword = ref(false)
const message = ref('')
const messageType = ref('')

const passwordForm = ref({
  current_password: '',
  new_password: '',
  new_password_confirmation: ''
})

const getInitials = (name) => {
  if (!name) return '?'
  const parts = name.split(' ')
  if (parts.length >= 2) {
    return parts[0][0].toUpperCase() + parts[1][0].toUpperCase()
  }
  return parts[0][0].toUpperCase()
}

const formatDate = (date) => {
  if (!date) return '-'
  try {
    const dateObj = new Date(date)
    if (isNaN(dateObj.getTime())) return date
    return dateObj.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  } catch (error) {
    return date
  }
}

const loadProfile = async () => {
  loading.value = true
  try {
    const response = await api.me()
    const userData = response.data.data
    user.value = userData.user || userData

    // Get account info
    const balanceResponse = await api.getBalance()
    agency.value = balanceResponse.data.data.agency || 'N/A'
    account.value = balanceResponse.data.data.account || 'N/A'
    accountDigit.value = balanceResponse.data.data.account_digit || ''
  } catch (error) {
    console.error('Erro ao carregar perfil:', error)
    message.value = 'Erro ao carregar perfil'
    messageType.value = 'error'
  } finally {
    loading.value = false
  }
}

const handleChangePassword = async () => {
  if (passwordForm.value.new_password !== passwordForm.value.new_password_confirmation) {
    message.value = 'As senhas não coincidem'
    messageType.value = 'error'
    return
  }

  changingPassword.value = true
  message.value = ''

  try {
    await api.changePassword(passwordForm.value)
    message.value = 'Senha alterada com sucesso!'
    messageType.value = 'success'

    // Clear form
    passwordForm.value = {
      current_password: '',
      new_password: '',
      new_password_confirmation: ''
    }
  } catch (error) {
    message.value = error.response?.data?.data?.error || 'Erro ao alterar senha'
    messageType.value = 'error'
  } finally {
    changingPassword.value = false
  }
}

onMounted(() => {
  loadProfile()
})
</script>

<style scoped>
.profile-info {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}

.profile-avatar {
  flex-shrink: 0;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: bold;
  color: white;
}

.profile-details {
  flex: 1;
}

hr {
  border: none;
  border-top: 1px solid #e5e7eb;
}

@media (max-width: 768px) {
  .profile-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .profile-details {
    width: 100%;
  }
}
</style>
