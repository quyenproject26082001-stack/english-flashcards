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
        versionCode = 3
        versionName = "3.0"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
}
