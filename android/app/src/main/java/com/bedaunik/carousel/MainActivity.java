package com.bedaunik.carousel;

import android.app.Activity;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import androidx.webkit.WebViewAssetLoader;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/** Menampilkan halaman offline dari aset, memilih file, dan menyimpan hasil ke galeri atau Unduhan. */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/assets/www/index.html";
    static final int PICK = 7;
    WebView web;
    ValueCallback<Uri[]> picking;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(0x18, 0x18, 0x1a));
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(0x18, 0x18, 0x1a));
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        // Android 15 menggambar sampai ke tepi layar: beri jarak untuk bilah sistem dan papan ketik
        root.setOnApplyWindowInsetsListener((v, in) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            }
            v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(), in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
            return in.consumeSystemWindowInsets();
        });
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
        web.addJavascriptInterface(new Bridge(), "BCCAndroid");

        WebViewAssetLoader assets = new WebViewAssetLoader.Builder().addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return assets.shouldInterceptRequest(r.getUrl()); }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                if ("https".equals(u.getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
            @Override public void onPageFinished(WebView v, String url) {
                if (BuildConfig.DEBUG && getIntent().getBooleanExtra("uji", false)) try { v.evaluateJavascript(read(getAssets().open("smoke.js")), null); } catch (Exception e) { Log.e("BCC", "uji", e); }
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picking != null) picking.onReceiveValue(null);
                picking = cb;
                ArrayList<String> mimes = new ArrayList<>();
                for (String a : p.getAcceptTypes()) for (String t : a.split(",")) if (t.trim().matches("(image|video)/.+")) mimes.add(t.trim());
                Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                if (!mimes.isEmpty()) i.putExtra(Intent.EXTRA_MIME_TYPES, mimes.toArray(new String[0]));
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                try { startActivityForResult(i, PICK); return true; } catch (Exception e) { picking = null; return false; }
            }
            @Override public boolean onConsoleMessage(ConsoleMessage m) { if (BuildConfig.DEBUG) Log.i("BCC", m.message()); return true; }
        });
        web.loadUrl(HOME);
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        if (req != PICK || picking == null) return;
        ArrayList<Uri> out = new ArrayList<>();
        if (res == RESULT_OK && data != null) {
            ClipData c = data.getClipData();
            if (c != null) for (int i = 0; i < c.getItemCount(); i++) out.add(c.getItemAt(i).getUri());
            else if (data.getData() != null) out.add(data.getData());
        }
        picking.onReceiveValue(out.isEmpty() ? null : out.toArray(new Uri[0]));
        picking = null;
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("!!(window.bccBack&&bccBack())", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }
    @Override protected void onPause() { super.onPause(); web.evaluateJavascript("typeof saveNow=='function'&&saveNow();0", null); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

    static String read(InputStream in) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
        while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
        return b.toString("UTF-8");
    }

    /** Dipanggil dari halaman: begin, write berulang, lalu finish. File baru terlihat setelah finish. */
    class Bridge {
        class Out { Uri uri; OutputStream os; String where; }
        final Map<String, Out> open = new ConcurrentHashMap<>();

        @JavascriptInterface public String begin(String name, String mime) {
            try {
                Out o = new Out(); Uri table; String dir;
                if (mime.startsWith("image/")) { table = MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY); dir = Environment.DIRECTORY_PICTURES; }
                else if (mime.startsWith("video/")) { table = MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY); dir = Environment.DIRECTORY_MOVIES; }
                else { table = MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY); dir = Environment.DIRECTORY_DOWNLOADS; }
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name.replaceAll("[\\\\/:*?\"<>|]", "-"));
                v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, dir + "/Bedaunik");
                v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                ContentResolver r = getContentResolver();
                o.uri = r.insert(table, v);
                o.os = r.openOutputStream(o.uri);
                o.where = (mime.startsWith("image/") || mime.startsWith("video/")) ? "galeri, album Bedaunik" : "Unduhan, folder Bedaunik";
                String id = o.uri.toString(); open.put(id, o); return id;
            } catch (Exception e) { Log.e("BCC", "begin", e); return ""; }
        }
        @JavascriptInterface public boolean write(String id, String b64) {
            Out o = open.get(id); if (o == null) return false;
            try { o.os.write(Base64.decode(b64, Base64.DEFAULT)); return true; }
            catch (Exception e) { Log.e("BCC", "write", e); drop(id); return false; }
        }
        @JavascriptInterface public String finish(String id) {
            Out o = open.remove(id); if (o == null) return "";
            try { o.os.close(); ContentValues v = new ContentValues(); v.put(MediaStore.MediaColumns.IS_PENDING, 0); getContentResolver().update(o.uri, v, null, null); return o.where; }
            catch (Exception e) { Log.e("BCC", "finish", e); return ""; }
        }
        void drop(String id) { Out o = open.remove(id); if (o != null) try { o.os.close(); getContentResolver().delete(o.uri, null, null); } catch (Exception ignored) { } }
    }
}
