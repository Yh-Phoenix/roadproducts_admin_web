import { encrypt, decrypt } from "@/utils/jsencrypt";
import Cookies from "js-cookie";
import { getCodeImg, getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
import store from "../store";
import router from "../router";

export const login = () => {
    // 点记住密码存储 密码
    Cookies.set("username", 'sxjksjcy', { expires: 120 });
    Cookies.set("rememberPassword", 'Sxjk2024@', { expires: 120, });
    Cookies.set("password", encrypt('Sxjk2024@'), { expires: 120 });
    Cookies.set("rememberMe", true, {
        expires: 120,
    });

    // 获取uuid
    getCodeImg().then((res1) => {
        let uuid = res1.data.uuid;

        // 获取公钥
        getPublicKey().then(res => {
            const encryptor = new JSEncrypt();
            encryptor.setPublicKey(res.data); // 设置公钥
            // 加密
            let encryptPwd = encryptor.encrypt('Sxjk2024@');

            // 登录
            store.dispatch("Login", { username: 'sxjksjcy', password: encryptPwd, uuid }).then(res => {
                // 菜单收缩
                store.dispatch("app/toggleSideBar");

                // 跳转首页
                router.push({ path: "/" }).catch(() => { });
            })



        })


    });







}