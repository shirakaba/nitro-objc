#include <jni.h>
#include "nitroobjcOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::nitroobjc::initialize(vm);
}
