package com.cleo.viewer3d;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.content.ClipData;
import android.content.ContentValues;
import android.graphics.Color;
import android.net.Uri;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.webkit.*;
import android.widget.Toast;
import java.io.OutputStream;
public class MainActivity extends Activity {
 private WebView web;
 private ValueCallback<Uri[]> chooser;
 private static final int PICK=42;
 @Override public void onCreate(Bundle b){
  super.onCreate(b);
  getWindow().setStatusBarColor(Color.rgb(13,18,28));
  getWindow().setNavigationBarColor(Color.rgb(13,18,28));
  web=new WebView(this);
  web.setBackgroundColor(Color.rgb(13,18,28));
  setContentView(web);
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);
  s.setAllowContentAccess(true);s.setAllowFileAccess(false);
  s.setAllowFileAccessFromFileURLs(false);s.setAllowUniversalAccessFromFileURLs(false);
  s.setSupportZoom(false);s.setMediaPlaybackRequiresUserGesture(true);
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){return true;}
  });
  web.addJavascriptInterface(new Bridge(),"CleoAndroid");
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onShowFileChooser(WebView w,ValueCallback<Uri[]> c,FileChooserParams p){
    if(chooser!=null)chooser.onReceiveValue(null);chooser=c;
    Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT);i.setType("*/*");
    i.addCategory(Intent.CATEGORY_OPENABLE);i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true);
    try{startActivityForResult(i,PICK);}catch(Exception e){chooser.onReceiveValue(null);chooser=null;return false;}return true;
   }
  });
  web.loadUrl("file:///android_asset/index.html");
 }
 @Override protected void onActivityResult(int request,int result,Intent data){
  super.onActivityResult(request,result,data);
  if(request!=PICK||chooser==null)return;
  Uri[] uris=null;
  if(result==RESULT_OK&&data!=null){
   ClipData clips=data.getClipData();
   if(clips!=null){uris=new Uri[clips.getItemCount()];for(int k=0;k<uris.length;k++)uris[k]=clips.getItemAt(k).getUri();}
   else if(data.getData()!=null)uris=new Uri[]{data.getData()};
  }
  chooser.onReceiveValue(uris);chooser=null;
 }
 public class Bridge{
  @JavascriptInterface public void savePng(String url){
   if(url==null||!url.startsWith("data:image/png;base64,")||url.length()>30000000)return;
   new Thread(()->{
    Uri uri=null;
    try{
     byte[] bytes=Base64.decode(url.substring(22),Base64.DEFAULT);
     ContentValues v=new ContentValues();
     v.put(MediaStore.Images.Media.DISPLAY_NAME,"CLEO3D-"+System.currentTimeMillis()+".png");
     v.put(MediaStore.Images.Media.MIME_TYPE,"image/png");
     v.put(MediaStore.Images.Media.RELATIVE_PATH,"Pictures/Cleo3D");
     v.put(MediaStore.Images.Media.IS_PENDING,1);
     uri=getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI,v);
     if(uri==null)throw new Exception("No URI");
     try(OutputStream out=getContentResolver().openOutputStream(uri)){if(out==null)throw new Exception("No stream");out.write(bytes);}
     v.clear();v.put(MediaStore.Images.Media.IS_PENDING,0);getContentResolver().update(uri,v,null,null);
     runOnUiThread(()->Toast.makeText(MainActivity.this,"Captura guardada en Galería",Toast.LENGTH_SHORT).show());
    }catch(Exception e){if(uri!=null)getContentResolver().delete(uri,null,null);runOnUiThread(()->Toast.makeText(MainActivity.this,"No se pudo guardar la captura",Toast.LENGTH_SHORT).show());}
   }).start();
  }
 }
 @Override protected void onPause(){super.onPause();web.onPause();}
 @Override protected void onResume(){super.onResume();if(web!=null)web.onResume();}
 @Override protected void onDestroy(){if(web!=null){web.removeJavascriptInterface("CleoAndroid");web.destroy();}super.onDestroy();}
}
