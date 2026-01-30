<template>
  <PageIntro eyebrow="Contact us" title="Let’s work together">
    <p>We can’t wait to hear from you.</p>
  </PageIntro>

  <Container class="mt-24 sm:mt-32 lg:mt-40">
    <div class="grid grid-cols-1 gap-x-8 gap-y-24 lg:grid-cols-2">
      <FadeIn class="lg:order-last">
        <form>
          <h2 class="font-display text-base font-semibold text-neutral-950">
            Work inquiries
          </h2>
          <div class="isolate mt-6 -space-y-px rounded-2xl bg-white/50">
            <div class="group relative z-0 transition-all focus-within:z-10">
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder=" "
                class="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition group-first:rounded-t-2xl group-last:rounded-b-2xl focus:border-neutral-950 focus:ring-neutral-950/5 focus:outline-hidden"
              />
              <label
                for="contact-name"
                class="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-neutral-950 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950"
              >
                Name
              </label>
            </div>
            <div class="group relative z-0 transition-all focus-within:z-10">
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder=" "
                class="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition group-first:rounded-t-2xl group-last:rounded-b-2xl focus:border-neutral-950 focus:ring-neutral-950/5 focus:outline-hidden"
              />
              <label
                for="contact-email"
                class="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-neutral-950 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950"
              >
                Email
              </label>
            </div>
            <div class="group relative z-0 transition-all focus-within:z-10">
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder=" "
                class="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition group-first:rounded-t-2xl group-last:rounded-b-2xl focus:border-neutral-950 focus:ring-neutral-950/5 focus:outline-hidden"
              />
              <label
                for="contact-company"
                class="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-neutral-950 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950"
              >
                Company
              </label>
            </div>
            <div class="group relative z-0 transition-all focus-within:z-10">
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder=" "
                class="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition group-first:rounded-t-2xl group-last:rounded-b-2xl focus:border-neutral-950 focus:ring-neutral-950/5 focus:outline-hidden"
              />
              <label
                for="contact-phone"
                class="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-neutral-950 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950"
              >
                Phone
              </label>
            </div>
            <div class="group relative z-0 transition-all focus-within:z-10">
              <input
                id="contact-message"
                name="message"
                type="text"
                placeholder=" "
                class="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition group-first:rounded-t-2xl group-last:rounded-b-2xl focus:border-neutral-950 focus:ring-neutral-950/5 focus:outline-hidden"
              />
              <label
                for="contact-message"
                class="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-neutral-950 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950"
              >
                Message
              </label>
            </div>
            <div class="border border-neutral-300 px-6 py-8 first:rounded-t-2xl last:rounded-b-2xl">
              <fieldset>
                <legend class="text-base/6 text-neutral-500">Budget</legend>
                <div class="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <label class="flex gap-x-3">
                    <input
                      type="radio"
                      name="budget"
                      value="25"
                      class="h-6 w-6 flex-none appearance-none rounded-full border border-neutral-950/20 outline-hidden checked:border-[0.5rem] checked:border-neutral-950 focus-visible:ring-1 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                    />
                    <span class="text-base/6 text-neutral-950">$25K – $50K</span>
                  </label>
                  <label class="flex gap-x-3">
                    <input
                      type="radio"
                      name="budget"
                      value="50"
                      class="h-6 w-6 flex-none appearance-none rounded-full border border-neutral-950/20 outline-hidden checked:border-[0.5rem] checked:border-neutral-950 focus-visible:ring-1 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                    />
                    <span class="text-base/6 text-neutral-950">$50K – $100K</span>
                  </label>
                  <label class="flex gap-x-3">
                    <input
                      type="radio"
                      name="budget"
                      value="100"
                      class="h-6 w-6 flex-none appearance-none rounded-full border border-neutral-950/20 outline-hidden checked:border-[0.5rem] checked:border-neutral-950 focus-visible:ring-1 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                    />
                    <span class="text-base/6 text-neutral-950">$100K – $150K</span>
                  </label>
                  <label class="flex gap-x-3">
                    <input
                      type="radio"
                      name="budget"
                      value="150"
                      class="h-6 w-6 flex-none appearance-none rounded-full border border-neutral-950/20 outline-hidden checked:border-[0.5rem] checked:border-neutral-950 focus-visible:ring-1 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                    />
                    <span class="text-base/6 text-neutral-950">More than $150K</span>
                  </label>
                </div>
              </fieldset>
            </div>
          </div>
          <Button type="submit" className="mt-10">
            Let’s work together
          </Button>
        </form>
      </FadeIn>

      <FadeIn>
        <h2 class="font-display text-base font-semibold text-neutral-950">
          Our offices
        </h2>
        <p class="mt-6 text-base text-neutral-600">
          Prefer doing things in person? We don’t but we have to list our
          addresses here for legal reasons.
        </p>

        <Offices class="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2" />

        <Border class="mt-16 pt-16">
          <h2 class="font-display text-base font-semibold text-neutral-950">
            Email us
          </h2>
          <dl class="mt-6 grid grid-cols-1 gap-8 text-sm sm:grid-cols-2">
            <div>
              <dt class="font-semibold text-neutral-950">Careers</dt>
              <dd>
                <a
                  href="mailto:careers@studioagency.com"
                  class="text-neutral-600 hover:text-neutral-950"
                >
                  careers@studioagency.com
                </a>
              </dd>
            </div>
            <div>
              <dt class="font-semibold text-neutral-950">Press</dt>
              <dd>
                <a
                  href="mailto:press@studioagency.com"
                  class="text-neutral-600 hover:text-neutral-950"
                >
                  press@studioagency.com
                </a>
              </dd>
            </div>
          </dl>
        </Border>

        <Border class="mt-16 pt-16">
          <h2 class="font-display text-base font-semibold text-neutral-950">
            Follow us
          </h2>
          <SocialMedia class="mt-6" />
        </Border>
      </FadeIn>
    </div>
  </Container>
</template>

<script setup>
import Border from '@/components/Border.vue'
import Button from '@/components/Button.vue'
import Container from '@/components/Container.vue'
import FadeIn from '@/components/FadeIn.vue'
import Offices from '@/components/Offices.vue'
import PageIntro from '@/components/PageIntro.vue'
import SocialMedia from '@/components/SocialMedia.vue'
</script>
