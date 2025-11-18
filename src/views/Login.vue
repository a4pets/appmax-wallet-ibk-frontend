<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>🏦 Digital Wallet IBK</h2>

      <div v-if="error" class="alert alert-error">{{ error }}</div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>E-mail</label>
          <input v-model="form.email" type="email" required placeholder="seu@email.com">
        </div>

        <div class="form-group">
          <label>Senha</label>
          <input v-model="form.password" type="password" required placeholder="********">
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%" :disabled="loading">
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>

      <div class="test-credentials">
        <p><strong>👤 Usuário de Teste:</strong></p>
        <p><small><strong>Email:</strong> test@example.com</small></p>
        <p><small><strong>Senha:</strong> password</small></p>
      </div>

      <div class="text-center mt-3">
        <p>Não tem conta? <router-link to="/register">Registre-se</router-link></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login } = useAuth()

const form = ref({
  email: '',
  password: ''
})

const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  loading.value = true
  error.value = ''

  const result = await login(form.value.email, form.value.password)

  if (result.success) {
    router.push('/dashboard')
  } else {
    error.value = result.message
  }

  loading.value = false
}
</script>
