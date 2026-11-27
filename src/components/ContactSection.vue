<template>
  <section id="contact" class="section-wrapper">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">
          <BaseIcon name="mail" :size="14" />
          <span>Get In Touch</span>
        </div>
        <h2 class="section-title">
          Let's Discuss New <span class="gradient-accent">Opportunities</span>
        </h2>
        <p class="section-subtitle">
          Currently serving notice period and available for immediate or near-term hiring. Feel free to connect directly.
        </p>
      </div>

      <div class="contact-grid">
        <!-- Contact Information Cards -->
        <div class="contact-info-cards">
          <!-- Email Card -->
          <div class="contact-card glass-card">
            <div class="contact-card-icon">
              <BaseIcon name="mail" :size="22" />
            </div>
            <div class="contact-card-details">
              <span class="card-label">Email Address</span>
              <a :href="`mailto:${personalInfo.email}`" class="card-value link-accent">
                {{ personalInfo.email }}
              </a>
            </div>
            <div class="card-actions">
              <button 
                class="action-btn" 
                @click="copyText(personalInfo.email, 'Email copied to clipboard!')"
                title="Copy Email"
              >
                <BaseIcon name="copy" :size="15" />
              </button>
              <a 
                :href="`mailto:${personalInfo.email}`" 
                class="action-btn"
                title="Send Mail"
              >
                <BaseIcon name="external-link" :size="15" />
              </a>
            </div>
          </div>

          <!-- Phone Card -->
          <div class="contact-card glass-card">
            <div class="contact-card-icon">
              <BaseIcon name="phone" :size="22" />
            </div>
            <div class="contact-card-details">
              <span class="card-label">Direct Phone / WhatsApp</span>
              <a :href="`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`" class="card-value link-accent">
                {{ personalInfo.phone }}
              </a>
            </div>
            <div class="card-actions">
              <button 
                class="action-btn" 
                @click="copyText(personalInfo.phone, 'Phone number copied to clipboard!')"
                title="Copy Phone"
              >
                <BaseIcon name="copy" :size="15" />
              </button>
              <a 
                :href="`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`" 
                class="action-btn"
                title="Call Phone"
              >
                <BaseIcon name="phone" :size="15" />
              </a>
            </div>
          </div>

          <!-- LinkedIn Card -->
          <div class="contact-card glass-card">
            <div class="contact-card-icon">
              <BaseIcon name="linkedin" :size="22" />
            </div>
            <div class="contact-card-details">
              <span class="card-label">Professional Profile</span>
              <a 
                :href="`https://${personalInfo.linkedin}`" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="card-value link-accent"
              >
                {{ personalInfo.linkedin }}
              </a>
            </div>
            <div class="card-actions">
              <a 
                :href="`https://${personalInfo.linkedin}`" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="action-btn"
                title="Open LinkedIn"
              >
                <BaseIcon name="external-link" :size="15" />
              </a>
            </div>
          </div>

          <!-- Location Card -->
          <div class="contact-card glass-card">
            <div class="contact-card-icon">
              <BaseIcon name="map-pin" :size="22" />
            </div>
            <div class="contact-card-details">
              <span class="card-label">Current Location</span>
              <span class="card-value">{{ personalInfo.location }}</span>
            </div>
          </div>
        </div>

        <!-- Interactive Contact Form -->
        <div class="contact-form-card glass-card">
          <h3 class="form-title">Send a Direct Message</h3>
          <p class="form-subtitle">Fill in the form below to reach out directly regarding engineering roles or collaborations.</p>

          <form @submit.prevent="handleSubmit" class="contact-form">
            <!-- Subject Quick-Pick Pills -->
            <div class="quick-topics">
              <span class="topics-label">Quick Subject:</span>
              <button 
                v-for="sub in quickSubjects" 
                :key="sub"
                type="button"
                class="topic-pill"
                :class="{ 'active': formData.subject === sub }"
                @click="formData.subject = sub"
              >
                {{ sub }}
              </button>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="sender-name">Your Full Name *</label>
                <input 
                  id="sender-name"
                  v-model="formData.name" 
                  type="text" 
                  required 
                  class="form-control" 
                  placeholder="e.g. John Doe / HR Recruiter"
                />
              </div>

              <div class="form-group">
                <label class="form-label" for="sender-email">Your Work Email *</label>
                <input 
                  id="sender-email"
                  v-model="formData.email" 
                  type="email" 
                  required 
                  class="form-control" 
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="message-subject">Subject</label>
              <input 
                id="message-subject"
                v-model="formData.subject" 
                type="text" 
                class="form-control" 
                placeholder="Job Opportunity / Role Discussion"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="message-body">Your Message *</label>
              <textarea 
                id="message-body"
                v-model="formData.message" 
                required 
                rows="4" 
                class="form-control" 
                placeholder="Hello Prasanna, we reviewed your profile and would love to connect regarding..."
              ></textarea>
            </div>

            <button type="submit" class="btn btn-primary full-width" :disabled="isSubmitting">
              <BaseIcon name="send" :size="16" />
              <span>{{ isSubmitting ? 'Sending Message...' : 'Send Message' }}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { personalInfo } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

const emit = defineEmits(['show-toast'])

const quickSubjects = [
  'Interview Invitation (FinTech/SDE)',
  'Full Stack Role (Vue/Go)',
  'Mobile Role (Flutter)'
]

const formData = ref({
  name: '',
  email: '',
  subject: quickSubjects[0],
  message: ''
})

const isSubmitting = ref(false)

function copyText(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    emit('show-toast', message)
  })
}

function handleSubmit() {
  isSubmitting.value = true

  setTimeout(() => {
    // Generate mailto link fallback
    const subject = encodeURIComponent(formData.value.subject || 'Portfolio Inquiry')
    const body = encodeURIComponent(`Name: ${formData.value.name}\nEmail: ${formData.value.email}\n\nMessage:\n${formData.value.message}`)
    
    // Notify user
    emit('show-toast', 'Message received! Also opening email client to confirm...')
    
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`

    // Reset
    formData.value = {
      name: '',
      email: '',
      subject: quickSubjects[0],
      message: ''
    }
    isSubmitting.value = false
  }, 600)
}
</script>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 2rem;
  align-items: start;
}

.contact-info-cards {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-card {
  padding: 1.35rem 1.6rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
<<<<<<< HEAD
=======
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  transition: all var(--transition-fast);
}

.contact-card:hover {
  transform: translateY(-2px);
  border-color: rgba(16, 185, 129, 0.4);
}

.contact-card-icon {
  width: 46px;
  height: 46px;
  border-radius: var(--radius-sm);
  background: rgba(16, 185, 129, 0.12);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-card-details {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
<<<<<<< HEAD
  flex-grow: 1;
=======
  flex: 1;
  min-width: 0;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  overflow: hidden;
}

.card-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--text-muted);
  font-weight: 600;
  letter-spacing: 0.05em;
}

.card-value {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.link-accent:hover {
  color: var(--accent-primary);
}

.card-actions {
  display: flex;
  gap: 0.45rem;
<<<<<<< HEAD
=======
  flex-shrink: 0;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.action-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.action-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  background: rgba(16, 185, 129, 0.1);
}

/* Contact Form Card */
.contact-form-card {
  padding: 2.25rem;
<<<<<<< HEAD
=======
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.form-title {
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 0.35rem;
}

.form-subtitle {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 1.75rem;
}

.quick-topics {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
}

.topics-label {
  font-size: 0.775rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-right: 0.25rem;
}

.topic-pill {
  font-size: 0.75rem;
  font-weight: 500;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-full);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.topic-pill:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.topic-pill.active {
  background: rgba(16, 185, 129, 0.15);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  font-weight: 600;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.full-width {
  width: 100%;
}

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
<<<<<<< HEAD
  }
}

@media (max-width: 600px) {
=======
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    width: 100%;
    min-width: 0;
  }

  .contact-info-cards {
    gap: 0.85rem;
    width: 100%;
    min-width: 0;
  }

  .contact-card {
    padding: 1rem 1.15rem;
    gap: 0.85rem;
    width: 100%;
    box-sizing: border-box;
  }

  .contact-card-icon {
    width: 40px;
    height: 40px;
  }

  .card-label {
    font-size: 0.7rem;
  }

  .card-value {
    font-size: 0.875rem;
  }

  .card-actions {
    gap: 0.35rem;
  }

  .action-btn {
    width: 30px;
    height: 30px;
  }

  .contact-form-card {
    padding: 1.5rem 1.15rem;
    width: 100%;
    box-sizing: border-box;
  }

  .form-title {
    font-size: 1.2rem;
  }

  .form-subtitle {
    font-size: 0.85rem;
    margin-bottom: 1.15rem;
  }

  .quick-topics {
    gap: 0.35rem;
    margin-bottom: 1rem;
  }

  .topic-pill {
    font-size: 0.72rem;
    padding: 0.25rem 0.55rem;
  }

>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
<<<<<<< HEAD
=======

  .form-group {
    margin-bottom: 0.95rem;
  }

  .form-control {
    font-size: 0.9rem;
    padding: 0.7rem 0.85rem;
    width: 100%;
    box-sizing: border-box;
  }

  textarea.form-control {
    min-height: 95px;
  }

  .btn.full-width {
    padding: 0.75rem 1.25rem;
    font-size: 0.925rem;
    width: 100%;
    box-sizing: border-box;
  }
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}
</style>
