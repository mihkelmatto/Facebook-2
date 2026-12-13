
<template>
    <Header />

    <main>
        <section class="contact-form">

            <p class="form-header">Contact Us</p>
            
            <div class="form-body">
                <div class="contact-item">
                    <svg
                        class="contact-icon"
                        viewBox="0 0 24 24"
                        v-html="emailSVG">
                    </svg>
    
                    <div class="contact-info">
                        <h3>Email</h3>
                        <p>contact@example.com</p>
                    </div>
                </div>
    
                <div class="contact-item">
                    <svg
                        class="contact-icon"
                        viewBox="0 0 24 24"
                        v-html="phoneSVG">
                    </svg>
    
                    <div class="contact-info">
                        <h3>Phone</h3>
                        <p>+372 0000 0000</p>
                    </div>
                </div>
    
                <div class="contact-item">
                    <svg
                        class="contact-icon"
                        viewBox="0 0 24 24"
                        v-html="addressSVG">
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

        import {
        emailSVG,
        phoneSVG,
        addressSVG
    } from '@/assets/svg.js';
    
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
