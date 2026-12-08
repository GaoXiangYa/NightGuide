package com.gaoxiang.nightguide;

import android.os.Bundle;

import androidx.core.view.WindowCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), true);
        int nightGuideBackground = 0xFF070C14;
        getWindow().setStatusBarColor(nightGuideBackground);
        getWindow().setNavigationBarColor(nightGuideBackground);
    }
}
