package com.margelo.nitro.nitroobjc
  
import com.facebook.proguard.annotations.DoNotStrip

@DoNotStrip
class NitroObjc : HybridNitroObjcSpec() {
  override fun multiply(a: Double, b: Double): Double {
    return a * b
  }
}
