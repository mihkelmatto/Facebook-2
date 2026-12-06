
<template>
    <Header />

    <main>
        <section class="contact-form">

            <p class="form-header">Contact Us</p>
            
            <div class="form-body">
                <div class="contact-item">
                    <svg class="contact-icon" viewBox="0 0 24 24">
                        <path d="M4 4h16v16H4z" />
                        <path d="m4 5 8 7 8-7" />
                    </svg>
    
                    <div class="contact-info">
                        <h3>Email</h3>
                        <p>contact@example.com</p>
                    </div>
                </div>
    
                <div class="contact-item">
                    <svg class="contact-icon" viewBox="0 0 24 24">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2
                        19.79 19.79 0 0 1-8.63-3.07
                        19.5 19.5 0 0 1-6-6
                        19.79 19.79 0 0 1-3.07-8.67
                        A2 2 0 0 1 4.11 2h3
                        a2 2 0 0 1 2 1.72
                        c.12.96.36 1.9.7 2.8
                        a2 2 0 0 1-.45 2.11L8.09 9.91
                        a16 16 0 0 0 6 6l1.27-1.27
                        a2 2 0 0 1 2.11-.45
                        c.9.34 1.84.58 2.8.7
                        A2 2 0 0 1 22 16.92z" />
                    </svg>
    
                    <div class="contact-info">
                        <h3>Phone</h3>
                        <p>+372 0000 0000</p>
                    </div>
                </div>
    
                <div class="contact-item">
                    <svg class="contact-icon" viewBox="0 0 24 24">
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10
                        a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                    </svg>
    
                    <div class="contact-info">
                        <h3>Address</h3>
                        <p>Our address</p>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <Footer />
</template>

<script setup>
    import Header from '@/components/Header.vue';
    import Footer from '@/components/Footer.vue';
</script>

<style scoped>
main {
    --button: hsl(210, 79%, 46%);
    --button-hover: hsl(210, 79%, 36%);

    --form-header-height: 1lh;
    --default-padding: 15px 50px;

    justify-content: center;

    .contact-form {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 25px;

        border: 1px solid var(--border-secondary);
        border-radius: 10px;

        background-color: var(--bg-content);
        width: min(580px, 90%);
        height: 450px;
        
        .form-header {
            display: flex;
            align-items: center;
            justify-content: center;
            
            width: 100%;
            min-width: max-content;
            height: var(--form-header-height);
    
            font-size: 35px;
            line-height: 2.5;
            font-weight: bold;
            border-bottom: 2px solid var(--border-secondary);
        }
        .form-body{
            display: flex;
            flex-direction: column;
            align-items: center;

            width: 100%;
            height: calc(100%);

            .contact-item {
                display: flex;
                align-items: center;
                gap: 20px;
                width: 100%;
                padding: var(--default-padding);
    
                .contact-icon {
                    width: 30px;
                    height: 30px;
                    flex-shrink: 0;
            
                    stroke: var(--text-primary);
                    stroke-width: 1.5;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                    fill: none;
                }
            
                .contact-info h3 {
                    margin: 0 0 5px;
                    font-size: 20px;
                }
            
                .contact-info p {
                    margin: 0;
                    font-size: 17px;
                    color: var(--text-primary);
                    overflow-wrap: anywhere;
                }
            }
        }
    }
}

@media (max-width: 480px) {
    main .contact-form {
        padding: 22px 16px;
    }
}
</style>
