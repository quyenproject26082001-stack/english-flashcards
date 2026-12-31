plugins {
    id("com.android.application") version "9.3.0"
}

android {
    namespace = "vn.englishflashcards"
    compileSdk = 36

    defaultConfig {
        applicationId = "vn.englishflashcards"
        minSdk = 24
        targetSdk = 36
        versionCode = 6
        versionName = "5.1"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("com.google.android.gms:play-services-auth:21.3.0")
    implementation("androidx.webkit:webkit:1.12.1")
}
