<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>Criar Conta</h2>

      <div v-if="error" class="alert alert-error">{{ error }}</div>
      <div v-if="success" class="alert alert-success">{{ success }}</div>

      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Nome Completo</label>
          <input v-model="form.name" type="text" required placeholder="João Silva">
        </div>

        <div class="form-group">
          <label>E-mail</label>
          <input v-model="form.email" type="email" required placeholder="seu@email.com">
        </div>

        <div class="form-group">
          <label>Senha</label>
          <input v-model="form.password" type="password" required placeholder="Min. 6 caracteres">
        </div>

        <div class="form-group">
          <label>Confirmar Senha</label>
          <input v-model="form.password_confirmation" type="password" required placeholder="Confirme sua senha">
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%" :disabled="loading">
          {{ loading ? 'Criando conta...' : 'Criar Conta' }}
        </button>
      </form>

      <div class="text-center mt-3">
        <p>Já tem conta? <router-link to="/login">Fazer login</router-link></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { register } = useAuth()

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const loading = ref(false)
const error = ref('')
const success = ref('')

const handleRegister = async () => {
  loading.value = true
  error.value = ''
  success.value = ''

  if (form.value.password !== form.value.password_confirmation) {
    error.value = 'As senhas não conferem'
    loading.value = false
    return
  }

  const result = await register(form.value)

  if (result.success) {
    success.value = 'Conta criada com sucesso!'
    setTimeout(() => {
      router.push('/dashboard')
    }, 1000)
  } else {
    error.value = result.message
  }

  loading.value = false
}
</script>
